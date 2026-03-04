export default class Button {

    constructor(className) {
        this.className = className
    }

    render() {
        const button = document.createElement("button")
        button.textContent = "Enviar"
        button.type = "submit"

        if(this.className){
            button.className = this.className
        }

        return button
    }
}