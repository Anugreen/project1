sap.ui.define([
    "sap/ui/test/opaQunit",
    "./pages/JourneyRunner"
], function (opaTest, runner) {
    "use strict";

    function journey() {
        QUnit.module("First journey");

        opaTest("Start application", function (Given, When, Then) {
            Given.iStartMyApp();

            Then.onTheAgencyList.iSeeThisPage();
            Then.onTheAgencyList.onFilterBar().iCheckFilterField("Agency ID");
            Then.onTheAgencyList.onFilterBar().iCheckFilterField("Agency Name");
            Then.onTheAgencyList.onFilterBar().iCheckFilterField("City");
            Then.onTheAgencyList.onFilterBar().iCheckFilterField("Country/Region Key");
            Then.onTheAgencyList.onTable().iCheckColumns(4, {"2":{"header":"Address"},"3":{"header":"Contact Data"},"Agency":{"header":"Agency ID"},"Name":{"header":"Agency Name"}});

        });


        opaTest("Navigate to ObjectPage", function (Given, When, Then) {
            // Note: this test will fail if the ListReport page doesn't show any data
            
            When.onTheAgencyList.onFilterBar().iExecuteSearch();
            
            Then.onTheAgencyList.onTable().iCheckRows();

            When.onTheAgencyList.onTable().iPressRow(0);
            Then.onTheAgencyObjectPage.iSeeThisPage();

        });

        opaTest("Teardown", function (Given, When, Then) { 
            // Cleanup
            Given.iTearDownMyApp();
        });
    }

    runner.run([journey]);
});