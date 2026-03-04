import IAbstractFactory from "./IAbstractFactory.js"
import Button from "../components/Button.js"
import Input from "../components/Input.js"
import Form from "../components/Form.js"

export default class MinimalistFactory extends IAbstractFactory {

    createForm() {
        return new Form("minimal-form")
    }

    createInput() {
        return new Input("minimal-input", "Escribe aqui")
    }

    createButton() {
        return new Button("minimal-button")
    }
}