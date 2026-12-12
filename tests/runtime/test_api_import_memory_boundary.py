from __future__ import annotations

import json
import os
from pathlib import Path
import subprocess
import sys

import pytest


@pytest.mark.parametrize("defer_routes", ["0", "1"], ids=["standard", "study"])
def test_api_import_keeps_optional_heavy_dependencies_cold(defer_routes, tmp_path) -> None:
    repo_root = Path(__file__).resolve().parents[2]
    probe = """
from contextlib import redirect_stdout
import json
import sys

# An empty runtime may emit first-run setup messages on stdout. Reserve
# stdout for the machine-readable inventory and keep the diagnostics.
with redirect_stdout(sys.stderr):
    import deeptutor.api.main  # noqa: F401

heavy_roots = {
    "anthropic",
    "docx",
    "fitz",
    "graphrag",
    "llama_index",
    "matplotlib",
    "networkx",
    "numpy",
    "openpyxl",
    "pandas",
    "pptx",
    "pypdf",
}
loaded = sorted(name for name in heavy_roots if name in sys.modules)
heavy_internal = {
    "deeptutor.agents.chat.agentic_pipeline",
    "deeptutor.agents.question.coordinator",
    "deeptutor.book.agents.page_planner",
    "deeptutor.book.engine",
    "deeptutor.co_writer.edit_agent",
    "deeptutor.services.embedding.client",
}
loaded_internal = sorted(name for name in heavy_internal if name in sys.modules)
print(json.dumps({"third_party": loaded, "internal": loaded_internal}))
"""

    result = subprocess.run(
        [sys.executable, "-c", probe],
        env={
            **os.environ,
            "DEEPTUTOR_HOME": str(tmp_path / "home"),
            "DEEPTUTOR_STUDY_RUNTIME": defer_routes,
            "DEEPTUTOR_DEFER_API_ROUTES": defer_routes,
        },
        cwd=repo_root,
        capture_output=True,
        check=True,
        text=True,
    )

    assert json.loads(result.stdout) == {"third_party": [], "internal": []}
