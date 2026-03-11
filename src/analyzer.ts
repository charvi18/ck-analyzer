import { Project } from "ts-morph"

import { calculateWMC } from "./metrics/wmc.js"
import { calculateDIT } from "./metrics/dit.js"
import { calculateNOC } from "./metrics/noc.js"
import { calculateCBO } from "./metrics/cbo.js"
import { calculateRFC } from "./metrics/rfc.js"
import { calculateLCOM } from "./metrics/lcom.js"

const project = new Project()

project.addSourceFilesAtPaths("sample-code/**/*.ts")

const files = project.getSourceFiles()

let allClasses:any[] = []

files.forEach(file => {

    allClasses.push(...file.getClasses())

})

allClasses.forEach(cls => {

    console.log("-------------")

    console.log("Class:", cls.getName())

    const wmc = calculateWMC(cls)
    const dit = calculateDIT(cls)
    const noc = calculateNOC(cls, allClasses)
    const cbo = calculateCBO(cls)
    const rfc = calculateRFC(cls)
    const lcom = calculateLCOM(cls)

    console.log("WMC:", wmc)
    console.log("DIT:", dit)
    console.log("NOC:", noc)
    console.log("CBO:", cbo)
    console.log("RFC:", rfc)
    console.log("LCOM:", lcom)

})