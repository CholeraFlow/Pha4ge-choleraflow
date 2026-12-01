const databaseOptions = {
  resfinder: {
    setupFlag: "--resfinder",
    runFlag: "--run_amr true",
    path: '--resfinder_db "$PWD/assets/databases/resfinder_db"',
  },
  virulencefinder: {
    setupFlag: "--virulencefinder",
    runFlag: "--run_virulence true",
    path: '--virulencefinder_db "$PWD/assets/databases/virulencefinder_db"',
  },
  cgmlst: {
    setupFlag: "--cgmlst",
    runFlag: "--run_cgmlst true",
    path: '--cgmlst_schema "$PWD/assets/databases/cgmlst_vibrio/schema"',
  },
};

const databaseChoices = [...document.querySelectorAll(".database-choice input")];
const databasePlan = document.querySelector("#database-plan");
const databasePlanCopy = document.querySelector("#database-plan-copy");
const databasePlanStatus = document.querySelector("#database-plan-status");

function updateDatabasePlan() {
  if (!databasePlan || !databasePlanCopy || !databasePlanStatus) {
    console.error("Database setup planner is missing its output elements.");
    return;
  }

  const selected = databaseChoices
    .filter((choice) => choice.checked)
    .map((choice) => databaseOptions[choice.value])
    .filter(Boolean);
  const selectedValues = new Set(
    databaseChoices.filter((choice) => choice.checked).map((choice) => choice.value),
  );
  databaseChoices.forEach((choice) => {
    choice.closest(".database-choice")?.classList.toggle("is-selected", choice.checked);
  });
  const lines = ["# Run from the CholeraFlow repository root."];

  if (selected.length === Object.keys(databaseOptions).length) {
    lines.push("python3 scripts/setup_databases.py --all");
  } else if (selected.length) {
    lines.push("python3 scripts/setup_databases.py \\");
    selected.forEach((option, index) => {
      lines.push(`  ${option.setupFlag}${index < selected.length - 1 ? " \\" : ""}`);
    });
  } else {
    lines.push("# No optional database download selected.");
  }

  if (selectedValues.has("cgmlst")) {
    lines.push(
      "",
      "# After installing and activating chewBBACA 3.3.10:",
      "python3 scripts/setup_databases.py --prepare-cgmlst --cpu 4",
    );
  }

  const runArguments = [
    "-profile docker",
    '--input "/absolute/path/to/your_samplesheet.csv"',
    "--outdir results",
    `--run_amr ${selectedValues.has("resfinder") ? "true" : "false"}`,
    `--run_virulence ${selectedValues.has("virulencefinder") ? "true" : "false"}`,
    `--run_cgmlst ${selectedValues.has("cgmlst") ? "true" : "false"}`,
    ...selected.map((option) => option.path),
  ];
  lines.push(
    "",
    "# Replace the samplesheet path. Use a new --outdir for each analysis.",
    "NXF_VER=24.10.5 nextflow run main.nf \\",
    ...runArguments.map((argument, index) =>
      `  ${argument}${index < runArguments.length - 1 ? " \\" : ""}`,
    ),
  );

  const output = lines.join("\n");
  databasePlan.textContent = output;
  databasePlanCopy.textContent = output;
  databasePlanStatus.textContent = selected.length
    ? `${selected.length} optional database${selected.length === 1 ? "" : "s"} selected. Review the commands; nothing has been downloaded.`
    : "No optional databases selected. The generated run disables these optional branches.";
}

databaseChoices.forEach((choice) => {
  choice.addEventListener("change", updateDatabasePlan);
});
updateDatabasePlan();
