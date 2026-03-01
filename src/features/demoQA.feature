#Caso de prueba a automatizar: 
#Navegar correctamente a la seccion textBox del sitio web DEMOQA

@Navegacin_textBox_happy_path @R1
Feature: Navegacion hacia la seccion textBox del sitio DEMO QA

#HISTORIA DE USUARIO:
#Como usuario del sitio web DEMO QA 
#Quiero poder navegar desde la pagina principal hasta la seccion de textBox
#Para poder comenzar con el formulario de textos

Background: Acceder al sitio web de DEMO QA - el background solo emplea una sola vez
Given el usuario esta en la pagina principal de demo QA

@esc001_happy_path @R1
Scenario: Navegar correctamente en la opcion textBox
When el usuario hace click en la opcion elements
And selecciono la opcion widgets
When selecciono la opcion menu
And selecciono el menu
#When obtengo el valor del input Full Name
# And selecciono la opcion checkBox
# When seleccion la opcion de Home
#And selecciono la opcion textBox
#When obtengo el valor del input Full Name
#And selecciono la opcion Checkbox
#And hace click en la opcion Home 

#And ingreso el full Name "Eleana"
#Then el usuario debe visualizar el titulo text box en la parte superior
#And selecciono la opcion widgets
#And selecciono la opcion selectMenu
#When selecciono la opcion "White" de la lista