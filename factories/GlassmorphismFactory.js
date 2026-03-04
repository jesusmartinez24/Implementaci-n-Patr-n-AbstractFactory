import IAbstractFactory from "./IAbstractFactory.js"
import Button from "../components/Button.js"
import Input from "../components/Input.js"
import Form from "../components/Form.js"

export default class GlassmorphismFactory extends IAbstractFactory {

    createForm() {
        return new Form("glass-form")
    }

    createInput() {
        return new Input("glass-input", "Escribe aqui")
    }

    createButton() {
        return new Button("glass-button")
    }
}