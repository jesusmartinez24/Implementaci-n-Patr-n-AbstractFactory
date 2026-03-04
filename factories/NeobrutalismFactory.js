import IAbstractFactory from "./IAbstractFactory.js"
import Button from "../components/Button.js"
import Input from "../components/Input.js"
import Form from "../components/Form.js"

export default class NeobrutalismFactory extends IAbstractFactory {

    createForm() {
        return new Form("neo-form")
    }

    createInput() {
        return new Input("neo-input", "Escribe aqui")
    }

    createButton() {
        return new Button("neo-button")
    }
}