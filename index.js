#!/usr/bin/env node
import { intro, outro, text, select, spinner } from "@clack/prompts";
import fs from "fs";
import path from "path";
import { execSync } from "child_process";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// 1️⃣ Introduction
intro("Creating a new Initial App project");

// 2️⃣ Project name
const projectName = await text({ message: "Enter project name:" });
if (!projectName) {
  console.error("Project name cannot be empty.");
  process.exit(1);
}

// 3️⃣ Check for relative path
if (path.isAbsolute(projectName) || projectName.includes("..")) {
  console.error("Please provide a relative path inside the current folder.");
  process.exit(1);
}

// 4️⃣ Project path
const projectPath = path.join(process.cwd(), projectName);

// 5️⃣ Check if folder exists
if (fs.existsSync(projectPath)) {
  console.error(`Folder "${projectName}" already exists.`);
  process.exit(1);
}

// 6️⃣ Create folder
fs.mkdirSync(projectPath, { recursive: true });

// 7️⃣ Copy template files
const templatePath = path.join(__dirname, "templates", "default");
fs.cpSync(templatePath, projectPath, { recursive: true });

// 8️⃣ Ask to install dependencies
const installDeps = await select({
  message: "Install dependencies?",
  options: [
    { value: "yes", label: "Yes" },
    { value: "no", label: "No" },
  ],
});

if (installDeps === "yes") {
  const s = spinner();
  s.start("Installing via npm...");
  try {
    execSync("npm install", { cwd: projectPath, stdio: "inherit" });
    s.stop("Dependencies installed!");
  } catch (err) {
    s.stop("Failed to install dependencies.");
    console.error(err);
  }
}

// 9️⃣ Outro with next steps
outro(
  `Project "${projectName}" has been created at: ${projectPath}

Next steps:
  cd ./${projectName}
  npm run dev`,
);
