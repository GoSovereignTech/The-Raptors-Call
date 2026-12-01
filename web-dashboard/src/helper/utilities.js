// live-free/src/helper/utilities.js 
// // LoremIpsum.js

export const LoremIpsum = `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque a mauris nec urna tincidunt porttitor. Donec fringilla ipsum nec risus eleifend semper. In hac habitasse platea dictumst. Sed viverra diam nec venenatis mollis. Pellentesque a dui est. Nunc at suscipit leo. Cras gravida lorem nec arcu feugiat tempus. Curabitur eu dignissim massa, ac ullamcorper sem. Sed ac elit est. Nullam arcu nulla, venenatis quis tempor vel, semper ac massa. Sed neque arcu, hendrerit eget tristique a, hendrerit et massa. Sed vehicula consectetur mauris. Duis ullamcorper ac mi sed ornare`;
/*
export const transformDateWithDateObject2 = (dtString) => {
  const [year, month, day] = dtString.split('-');
  const dt = new Date(year, month - 1, day); // Construct as local date
  const mm = String(dt.getMonth() + 1).padStart(2, '0');
  const dd = String(dt.getDate()).padStart(2, '0');
  const yyyy = dt.getFullYear();
  return `${mm}/${dd}/${yyyy}`;
};
*/

export const clearTheLoginVariables = () => {
    localStorage.removeItem("guid");
    localStorage.removeItem("queryCompany");
    localStorage.removeItem("usersRoleInGUIDContext");
    localStorage.removeItem("associatedTherapistId");
    localStorage.removeItem("associatedClientId");

    sessionStorage.removeItem("successfulInvitation");
    sessionStorage.removeItem("sessionassociatedTherapistId");
    sessionStorage.removeItem("sessionassociatedClientId");
    sessionStorage.removeItem("userRole");
    console.log("clearing as LOGOUT");

};
export const usaStates = ["Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado", "Connecticut", "Delaware", "Florida", "Georgia", "Hawaii", "Idaho", "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky", "Louisiana", "Maine", "Maryland", "Massachusetts", "Michigan", "Minnesota", "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada", "New Hampshire", "New Jersey", "New Mexico", "New York", "North Carolina", "North Dakota", "Ohio", "Oklahoma", "Oregon", "Pennsylvania", "Rhode Island", "South Carolina", "South Dakota", "Tennessee", "Texas", "Utah", "Vermont", "Virginia", "Washington", "West Virginia", "Wisconsin", "Wyoming"];


export const transformDateWithDateObject2 = (dtString) => {
    // dtString is strictly expected to be in the format "YYYY-MM-DD"
    const regex = /^\d{4}-\d{2}-\d{2}$/; // Proper regex for date format validation

    if (!dtString || typeof dtString !== "string" || !regex.test(dtString)) {
        console.error(
            `Invalid dtString provided to transformDateWithDateObject2: "${dtString}". Expected format: "YYYY-MM-DD".`
        );
        return "Unexpected Error. Admin Notified.";
    }

    try {
        const [year, month, day] = dtString.split("-");
        const dt = new Date(year, month - 1, day); // Construct as local date

        // Validate if the resulting date is valid
        if (isNaN(dt.getTime())) {
            console.error(
                `Failed to construct a valid date from dtString: "${dtString}".`
            );
            return "Unexpected Error. Admin Notified.";
        }

        const mm = String(dt.getMonth() + 1).padStart(2, "0");
        const dd = String(dt.getDate()).padStart(2, "0");
        const yyyy = dt.getFullYear();
        return `${mm}/${dd}/${yyyy}`;
    } catch (err) {
        console.error(
            `Unexpected error occurred in transformDateWithDateObject2: ${err.message}`
        );
        return "Unexpected Error. Admin Notified.";
    }
};

// import { isExpired } from "./../helper/utilities.js";
export const isExpired = (expiryDateField) => {
    // Validate that the input is a valid Date object
    if (expiryDateField && typeof expiryDateField === "object" && expiryDateField instanceof Date) {
        // Compare current time to the expiry date
        return Date.now() > expiryDateField.getTime();
    }

    console.error("Invalid expiryDateField: must be a valid Date object.");
    return false; // Default to "not expired" if input is invalid
};

export const LINK_EXPIRATION_DAYS = 14;
export const PRODUCTION_HOSTING_SERVER = "https://theRaptors.netlify.app/personality";
export const PRODUCTION_STAGING_SERVER = "https://theRaptors.netlify.app/personality-staging";