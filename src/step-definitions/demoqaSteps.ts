import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import  DemoQAPage  from "../pages/DemoQAPage";


const demoqapage = new DemoQAPage();

Given('el usuario esta en la pagina principal de demo QA', async function() {
    await demoqapage.navigateHomeDemoQa();
});

When('el usuario hace click en la opcion elements', async function(){
     await demoqapage.clickOptionElements();
});

When('selecciono la opcion widgets', async function() {
    await demoqapage.selectWidgets();
});

When('selecciono la opcion menu', async function() {
    await demoqapage.optionMenu();
});

When('selecciono el menu', async function() {
    await demoqapage.selectOptionMenu();
});

/*
When('el usuario hace click en la opcion elements', async function(){
     await demoqapage.clickOptionElements();
}); 

When('selecciono la opcion checkBox', async function(){
     await demoqapage.selectOptionCheckBox();
}); 

When('seleccion la opcion de Home', async function(){
     await demoqapage.clickOptionHome();
});

/*
When('selecciono la opcion textBox', async function(){
     await demoqapage.clickOptionTextBox();
}); 

When('obtengo el valor del input Full Name', async function(){
     await demoqapage.getFullNameInputValue();
}); 


When('selecciono la opcion textBox', async function(){
     await demoqapage.clickOptionTextBox();
}); 


When('hace click en la opcion Home', async function(){
     await demoqapage.clickOptionHome();
}); 
*/
/*
Then('el usuario debe visualizar el titulo text box en la parte superior', async function() {
    await demoqapage.validateTextBox();
});


When('ingreso el full Name {string}', async function( fullName: string) {
    await demoqapage.enterFullName(fullName);
});



When('selecciono la opcion widgets', async function() {
    await demoqapage.selectWidgets();
});

When('selecciono la opcion selectMenu', async function() {
    await demoqapage.selectMenu();
});

When('selecciono la opcion {string} de la lista', async function(color: string) {
    await demoqapage.selectColor(color);
});
*/