sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"ao/samples/anwork/test/integration/pages/AnalyticsWosList",
	"ao/samples/anwork/test/integration/pages/AnalyticsWosObjectPage"
], function (JourneyRunner, AnalyticsWosList, AnalyticsWosObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('ao/samples/anwork') + '/test/flp.html#app-preview',
        pages: {
			onTheAnalyticsWosList: AnalyticsWosList,
			onTheAnalyticsWosObjectPage: AnalyticsWosObjectPage
        },
        async: true
    });

    return runner;
});

