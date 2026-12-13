
const accounts = {
    "DEMO001": {
        status: "ACTIVE",
        meterReading: "AVAILABLE",
        billingHold: "NO",
        accountSetup: "COMPLETE"
    },

    "DEMO002": {
        status: "ACTIVE",
        meterReading: "MISSING",
        billingHold: "NO",
        accountSetup: "COMPLETE"
    },

    "DEMO003": {
        status: "ACTIVE",
        meterReading: "AVAILABLE",
        billingHold: "YES",
        accountSetup: "COMPLETE"
    },

    "DEMO004": {
        status: "ACTIVE",
        meterReading: "MISSING",
        billingHold: "NO",
        accountSetup: "INCOMPLETE"
    },

    "DEMO005": {
        status: "ACTIVE",
        meterReading: "MISSING",
        billingHold: "YES",
        accountSetup: "COMPLETE"
    },

    "DEMO006": {
        status: "ACTIVE",
        meterReading: "AVAILABLE",
        billingHold: "NO",
        accountSetup: "COMPLETE"
    },

    "DEMO007": {
        status: "ACTIVE",
        meterReading: "MISSING",
        billingHold: "NO",
        accountSetup: "INCOMPLETE"
    },

    "DEMO008": {
        status: "ACTIVE",
        meterReading: "AVAILABLE",
        billingHold: "YES",
        accountSetup: "COMPLETE"
    },

    "DEMO009": {
        status: "ACTIVE",
        meterReading: "MISSING",
        billingHold: "YES",
        accountSetup: "INCOMPLETE"
    },

    "DEMO010": {
        status: "ACTIVE",
        meterReading: "AVAILABLE",
        billingHold: "NO",
        accountSetup: "COMPLETE"
    }
};


function searchAccount() {

    const accountID = document
        .getElementById("accountInput")
        .value.trim().toUpperCase();

    const account = accounts[accountID];

    if (Object.hasOwn(accounts, accountID)) {

        document.getElementById("lookupStatus")
            .textContent = "FOUND";

        document.getElementById("accountID")
            .textContent = accountID;

        document.getElementById("accountStatus")
            .textContent = account.status;

        document.getElementById("meterReading")
            .textContent = account.meterReading;

        document.getElementById("billingHold")
            .textContent = account.billingHold;

        document.getElementById("accountSetup")
            .textContent = account.accountSetup;

    } else {

        document.getElementById("lookupStatus")
            .textContent = "NOT_FOUND";

        document.getElementById("accountID")
            .textContent = "-";

        document.getElementById("accountStatus")
            .textContent = "-";

        document.getElementById("meterReading")
            .textContent = "-";

        document.getElementById("billingHold")
            .textContent = "-";

        document.getElementById("accountSetup")
            .textContent = "-";
    }
}
