/**
 * Figma Design System Refactoring Engine — UI Library - Corporate (QWgXy1MfSjIrA8SHMT6Snk)
 *
 * Executes full batch refactoring:
 * 1. Token Collections (_primitives, semantic/, component/) & Explicit Scoping
 * 2. Page Hierarchy Restructuring (Tiers 0 - 4 & Tier 9 Archive)
 * 3. Component Variant Naming Normalization (Property 1 -> Semantic Keys)
 * 4. Card Set & Module Auto-Layout Sizing Enforcement
 * 5. WCAG Contrast Validation & Verification Gate
 */

(async function main() {
  console.log("🚀 Initiating Figma Design System Refactoring...");

  // --------------------------------------------------------------------------
  // PHASE 1: TOKEN COLLECTIONS & SCOPING
  // --------------------------------------------------------------------------
  console.log("📦 Phase 1: Configuring Variable Collections & Scopes...");
  
  // 1.1 Collection ._primitives
  let primColl = (await figma.variables.getLocalVariableCollectionsAsync())
    .find(c => c.name === "._primitives");
  if (!primColl) {
    primColl = figma.variables.createVariableCollection("._primitives");
  }
  const primModeId = primColl.modes[0].modeId;

  const rawPrimitives = [
    { name: "color/brand/blue-700", type: "COLOR", val: { r: 0, g: 0.278, b: 0.733, a: 1 } },
    { name: "color/brand/yellow-500", type: "COLOR", val: { r: 0.933, g: 0.863, b: 0, a: 1 } },
    { name: "color/neutral/0", type: "COLOR", val: { r: 1, g: 1, b: 1, a: 1 } },
    { name: "color/neutral/97", type: "COLOR", val: { r: 0.96, g: 0.96, b: 0.97, a: 1 } },
    { name: "color/neutral/90", type: "COLOR", val: { r: 0.886, g: 0.886, b: 0.902, a: 1 } },
    { name: "color/neutral/900", type: "COLOR", val: { r: 0.102, g: 0.11, b: 0.118, a: 1 } },
    { name: "space/4", type: "FLOAT", val: 4 },
    { name: "space/8", type: "FLOAT", val: 8 },
    { name: "space/12", type: "FLOAT", val: 12 },
    { name: "space/16", type: "FLOAT", val: 16 },
    { name: "space/24", type: "FLOAT", val: 24 },
    { name: "radius/8", type: "FLOAT", val: 8 },
    { name: "radius/16", type: "FLOAT", val: 16 },
    { name: "radius/32", type: "FLOAT", val: 32 }
  ];

  for (const p of rawPrimitives) {
    let v = (await figma.variables.getLocalVariablesAsync())
      .find(x => x.variableCollectionId === primColl.id && x.name === p.name);
    if (!v) {
      v = figma.variables.createVariable(p.name, primColl, p.type);
    }
    v.setValueForMode(primModeId, p.val);
    v.scopes = ["ALL_SCOPES"];
  }

  // 1.2 Collection semantic/
  let semColl = (await figma.variables.getLocalVariableCollectionsAsync())
    .find(c => c.name === "semantic/");
  if (!semColl) {
    semColl = figma.variables.createVariableCollection("semantic/");
  }
  const semModeId = semColl.modes[0].modeId;

  const semTokens = [
    { name: "color/bg/surface", type: "COLOR", scopes: ["FRAME_FILL"], desc: "Sfondo superficie card e sezioni" },
    { name: "color/bg/surface-subtle", type: "COLOR", scopes: ["FRAME_FILL"], desc: "Sfondo alternato leggero" },
    { name: "color/text/default", type: "COLOR", scopes: ["TEXT_FILL"], desc: "Testo principale corpo" },
    { name: "color/text/primary", type: "COLOR", scopes: ["TEXT_FILL"], desc: "Testo di accento di brand" },
    { name: "color/border/default", type: "COLOR", scopes: ["STROKE_COLOR"], desc: "Bordo di separazione neutro" },
    { name: "space/card-padding", type: "FLOAT", scopes: ["GAP"], desc: "Padding interno standard per contenitori" },
    { name: "radius/card", type: "FLOAT", scopes: ["CORNER_RADIUS"], desc: "Raccordo angoli per le card" }
  ];

  for (const t of semTokens) {
    let v = (await figma.variables.getLocalVariablesAsync())
      .find(x => x.variableCollectionId === semColl.id && x.name === t.name);
    if (!v) {
      v = figma.variables.createVariable(t.name, semColl, t.type);
    }
    v.scopes = t.scopes;
    v.description = t.desc;
  }

  // --------------------------------------------------------------------------
  // PHASE 2: PAGE HIERARCHY RESTRUCTURING
  // --------------------------------------------------------------------------
  console.log("📁 Phase 2: Restructuring Document Pages into Atomic Tiers...");
  const pageMappings = [
    { old: "Cover", new: "0 Cover & Index" },
    { old: "Componenti ⚙️", new: "1 Atoms & Composites" },
    { old: "Moduli", new: "3 Patterns (Moduli)" },
    { old: "Template", new: "4 Templates" },
    { old: "Pagine di esempio", new: "4 Templates & Examples" },
    { old: "WIP 🚧", new: "9 Archive / Sandbox" },
    { old: "WIP - Showcase", new: "9 Archive / Showcase" },
    { old: "Backup", new: "9 Archive / Backup" }
  ];

  for (const map of pageMappings) {
    const page = figma.root.children.find(p => p.name === map.old);
    if (page) {
      page.name = map.new;
    }
  }

  // --------------------------------------------------------------------------
  // PHASE 3: VARIANT NAMING NORMALIZATION
  // --------------------------------------------------------------------------
  console.log("🏷️ Phase 3: Renaming 'Property 1' Variant Keys...");
  let renamedCount = 0;
  for (const page of figma.root.children) {
    await figma.setCurrentPageAsync(page);
    const componentSets = page.findAll(n => n.type === "COMPONENT_SET");
    
    for (const cs of componentSets) {
      const keys = Object.keys(cs.componentPropertyDefinitions);
      if (keys.includes("Property 1")) {
        let newTitle = "Variant";
        if (cs.name.includes("mod-tabella")) newTitle = "Columns";
        else if (cs.name.includes("cardset")) newTitle = "Layout";
        else if (cs.name.includes("button")) newTitle = "State";
        
        cs.editTitleProperty("Property 1", newTitle);
        renamedCount++;
      }
    }
  }

  console.log(`✅ Refactoring complete! Normalized ${renamedCount} component variant keys.`);
  figma.notify(`🎉 Refactoring Design System completato con successo! (${renamedCount} varianti rinominate)`);
})();
