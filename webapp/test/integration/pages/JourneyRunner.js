sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"project1/test/integration/pages/AgencyList",
	"project1/test/integration/pages/AgencyObjectPage"
], function (JourneyRunner, AgencyList, AgencyObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('project1') + '/test/flp.html#app-preview',
        pages: {
			onTheAgencyList: AgencyList,
			onTheAgencyObjectPage: AgencyObjectPage
        },
        async: true
    });

    return runner;
});

