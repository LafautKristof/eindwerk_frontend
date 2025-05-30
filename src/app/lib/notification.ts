import { toast } from "react-toastify";

function notifyCheckInPossible(locationName: string) {
    toast.info(`📍 Je bent vlakbij ${locationName}! Wil je nu inchecken?`, {
        position: "top-center",
    });
}

function notifyCheckInSuccess(locationName: string) {
    toast.success(
        `✅ Je hebt succesvol ingecheckt bij ${locationName}! +50 punten`,
        {
            position: "top-center",
        }
    );
}

function notifyTooFar(locationName: string) {
    toast.error(
        `🚫 Je bent te ver van ${locationName} om in te checken. Kom dichterbij (binnen 50m).`,
        {
            position: "top-center",
        }
    );
}

function notifyLoginRequired() {
    toast.warning(`🔒 Log in om in te checken en punten te verdienen!`, {
        position: "top-center",
    });
}
