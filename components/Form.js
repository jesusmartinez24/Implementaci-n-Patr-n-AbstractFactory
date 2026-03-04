export default class Form {

    constructor(className) {
        this.className = className
        this.children = []
    }

    add(component) {
        this.children.push(component)
    }

    render() {
        const form = document.createElement("form")

        if(this.className){
            form.className = this.className
        }

        this.children.forEach(child => {
            form.appendChild(child.render())
        })

        return form
    }
}