import DarktechFactory from "./factories/DarktechFactory.js"
import GlassmorphismFactory from "./factories/GlassmorphismFactory.js"
import NeobrutalismFactory from "./factories/NeobrutalismFactory.js"
import MinimalistFactory from "./factories/MinimalistFactory.js"

const selector = document.getElementById("styleSelector")
const app = document.getElementById("app")
const themeLink = document.getElementById("themeStylesheet")

function render(factory) {
    app.innerHTML = ""

    const form = factory.createForm()
    const input1 = factory.createInput()
    const input2 = factory.createInput()
    const button = factory.createButton()

    form.add(input1)
    form.add(input2)
    form.add(button)

    app.appendChild(form.render())
}

selector.addEventListener("change", () => {

    switch(selector.value) {
        case "neo":
            themeLink.href = "styles/neobrutalismo.css"
            render(new NeobrutalismFactory())
            break

        case "glass":
            themeLink.href = "styles/glassmorphism.css"
            render(new GlassmorphismFactory())
            break

        case "dark":
            themeLink.href = "styles/darktech.css"
            render(new DarktechFactory())
            break

        case "minimal":
            themeLink.href = "styles/minimalista-style.css"
            render(new MinimalistFactory())
            break
    }

})

render(new NeobrutalismFactory())