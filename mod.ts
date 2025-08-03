import {
    createSystem,
    createVirtualTypeScriptEnvironment,
    createDefaultMapFromCDN,
} from "https://esm.sh/@typescript/vfs@1.6.1?deps=typescript@5.9.2"
import ts, { ScriptTarget } from "https://esm.sh/typescript@5.9.2"

const fsMap = await createDefaultMapFromCDN(
    { target: ts.ScriptTarget.ES2024 },
    "5.9.2",
    true,
    ts,
)
fsMap.set("mod.ts", `
    const a = "Hello, World!"
`)

const system = createSystem(fsMap)

const env = createVirtualTypeScriptEnvironment(
    system,
    ["mod.ts"],
    ts,
    {
        target: ScriptTarget.ES2024,
    },
)

console.log(
    env.languageService.findReferences("mod.ts", 6)
)
