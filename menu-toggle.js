/*
This is code for the menu-toggle button
*/

document.addEventListener("DOMContentLoaded", function() {

    /*****   Function Definitions:    ******/

    function select(elementToSelect)
    {
        var selection = document.querySelector(elementToSelect);
        return selection;
    }

    function toggleHandler(elementToToggle)
    {
        elementToToggle.classList.toggle("showMenusNav");
    }

    function menuButtonClickHandler()
    {
        toggleHandler(navWithMenuLinks);
    }

    /*****  Menu Button Code:    ******/

    var menuTogglerButton = select("#menus-toggle");

    var navWithMenuLinks = select("#menus-nav");

    menuTogglerButton.addEventListener("click", menuButtonClickHandler);

});
