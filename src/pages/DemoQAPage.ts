import { expect } from "@playwright/test";
import { time } from "console";
import { TIMEOUT } from "dns";
export default class DemoQAPage {

    private Elements ={
   
        //aca van los xpaths de los elementos de la web mediante uso del dom
        // Por xpath

       /* textBoxLbl: "//*[@id='app']/div/div/div/div[1]/div/div/div[1]/span/div/div[1]/text()" ,         
        fullNameInput : "//*[@id='userName']",
        
        // por texto
        fullNameLbl: "//label[contains(text(), 'Full Name')]",
        textBoxSpan: "//span[contains(text(), 'Text Box')]"*/

        /* Por css
        fullNameInput: "#userName",
        emailInput: "#userEmail",
        submitBtn: "#submit",*/

        /*por xpath la busqueda es por id, se usa para proyectos mas complejos
       fullNameInput: "//input[@id='userName']",
       currentAdressTxtArea: "//textarea[@id='currentAddress']",
       submitBtn: "//button[@id='submit']",
       ejemplorapido: "//*[@id='userName']",  */

       elementsLbl: "//*[@id='app']/div[1]/div/div[2]/div/a[1]/div/div/div[3]/h5",
       optionTextBoxBtn: "//span[contains(text(), 'Text Box')]",
       fullNameInput: "//*[@id='userName']",
       optionWidgets: "//*[@id='app']/div/div/div/div[1]/div/div/div[4]/span/div/div[1]" ,
       selectMenuBtn: "//span[contains(text(), 'Select Menu')]",
       selectColorCbo: "//*[@id='oldSelectMenu']",
       OptionCheckBoxBtn: "//span[contains(text(), 'Check Box')]", 
       optionHome: "//*[@id='tree-node']/ol/li/span/label/span[1]",
       checkBoxlbl: "//*[@id='app']/div/div/div/div[2]/h1",
       widgetBtn: "//*[@id='app']/div/div/div/div[1]/div/div/div[4]/span/div/div[1]",
       MenuOption: "//span[contains(text(),'Menu')]",
       Menu2Desplegable: "//*[@id='nav']/li[2]/a"
    }

    

    /*
    getFullNameInputHandler(){
        return findElement('');
    }*/


    async navigateHomeDemoQa(){

        await global.page.goto(process.env.BASE_URL_DEMOQA,{timeout: 10000});
        //await global.page.waitForLoadState('networkidle');

    }


    async clickOptionElements(){

        await global.page.click(this.Elements.elementsLbl); 

    }

     async selectWidgets(){
        await global.page.click(this.Elements.widgetBtn);
    }

     async optionMenu(){
        await global.page.click(this.Elements.MenuOption);
    }

     async selectOptionMenu(){
        //emplear metodo hover para simular el movimiento del mouse sobre el elemento, esto es util para elementos que se despliegan al hacer hover
        await global.page.click(this.Elements.Menu2Desplegable);
        await global.page.hover(this.Elements.Menu2Desplegable);
    }

    /*

    async selectOptionCheckBox(){
        await global.page.click(this.Elements.OptionCheckBoxBtn);

    }

    async clickOptionHome(){

       await global.page.waitForSelector(this.Elements.optionHome);

       //El empleo del metodo waitfortimeout es para esperar un tiempo determinado a que el elemento este disponible, en este caso se espera 5 segundos
       //10 segundos es el tiempo maximo de espera, si el elemento se encuentra antes de ese tiempo, el test continua su ejecucion, pero si el elemento no se encuentra en ese tiempo, el test falla 
       //No se usa en produccion 
       await global.page.waitForTimeout(10000);

      
       global.validateElementVisible = await global.page.locator(this.Elements.checkBoxlbl).isVisible();
       console.log("El elemento es visible: " + global.validateElementVisible);
        
      
       await global.page.click(this.Elements.optionHome); 
       global.ObtenerEstadoMarcado  = await global.page.isChecked(this.Elements.optionHome);
       console.log("El estado del metodo es: " + global.ObtenerEstadoMarcado); 
        
    }
    
    async clickOptionHome(){

        global.obtenerMensaje = await global.page.textContent(this.Elements.checkBoxlbl);
        console.log("El elemento obtenido es: " + global.obtenerMensaje);  

        global.obtenerMensajeVisible = await global.page.innerText(this.Elements.checkBoxlbl);
        console.log("El elemento visible visible es: " + global.obtenerMensajeVisible); 

        
        await global.page.check(this.Elements.optionHome);
        await global.page.uncheck(this.Elements.optionHome);
    }

    async clickOptionTextBox(){
        await global.page.click(this.Elements.optionTextBoxBtn);
    }

    async getFullNameInputValue(){
        global.obtenerValorInputValue = await global.page.locator(this.Elements.fullNameInput).inputValue();
        console.log("El valor del input es: " + global.obtenerValorInputValue); 
    }



    async validateTextBox(){
    }

    async enterFullName(fullName: string){
        await global.page.type(this.Elements.fullNameInput, fullName);
        await global.page.press(this.Elements.fullNameInput, 'Tab');
    }

    async selectWidgets(){
        await global.page.click(this.Elements.optionWidgets);
    }

    async selectMenu(){
        await global.page.click(this.Elements.selectMenuBtn);
    }

    async selectColor(color: string){
        await global.page.selectOption(this.Elements.selectColorCbo, color);
    }

    */

}  