export default class Input {

    constructor(className, placeholder) {
        this.className = className
        this.placeholder = placeholder
    }

    render() {
        const input = document.createElement("input")
        input.type = "text"
        input.placeholder = this.placeholder

        if(this.className){
            input.className = this.className
        }

        return input
    }
}