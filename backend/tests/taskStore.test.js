const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

test("tasks persist across module reloads using SQLite", async () => {
    const dbPath = path.join(os.tmpdir(), `task-manager-${Date.now()}.sqlite`);
    process.env.SQLITE_DB_PATH = dbPath;

    delete require.cache[require.resolve("../models/Task")];
    const TaskA = require("../models/Task");
    await TaskA.create({ title: "Write SQL migration", completed: false });

    delete require.cache[require.resolve("../models/Task")];
    const TaskB = require("../models/Task");
    const tasks = await TaskB.find();

    assert.ok(tasks.some((task) => task.title === "Write SQL migration"));

    TaskB.resetDb();
});
