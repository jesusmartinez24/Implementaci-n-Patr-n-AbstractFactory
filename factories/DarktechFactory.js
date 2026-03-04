import IAbstractFactory from "./IAbstractFactory.js"
import Button from "../components/Button.js"
import Input from "../components/Input.js"
import Form from "../components/Form.js"

export default class DarktechFactory extends IAbstractFactory {

    createForm() {
        return new Form("dark-form")
    }

    createInput() {
        return new Input("dark-input", "Escribe aqui")
    }

    createButton() {
        return new Button("dark-button")
    }
}