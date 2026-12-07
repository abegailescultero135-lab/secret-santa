
// ======================================
// SUPABASE CONFIGURATION
// ======================================

const SUPABASE_URL = "https://sztvrhbzcebfhdejgwiu.supabase.co";
const SUPABASE_KEY = "sb_publishable_bvxm0PrJsC12AM49VkaKlw_DLlyX7nX";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

// ======================================
// WEBSITE ELEMENTS
// ======================================

const drawForm = document.getElementById("drawForm");
const participantInput = document.getElementById("participant");
const pinInput = document.getElementById("pin");
const drawButton = document.getElementById("drawButton");

const statusMessage = document.getElementById("statusMessage");

const drawCard = document.getElementById("drawCard");
const resultCard = document.getElementById("resultCard");

const receiverName = document.getElementById("receiverName");
const hideButton = document.getElementById("hideButton");

// ======================================
// DRAW FUNCTION
// ======================================

drawForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const participant = participantInput.value;
    const pin = pinInput.value.trim();

    // Basic validation
    if (!participant || !/^[0-9]{8}$/.test(pin)) {
        statusMessage.textContent =
            "Please select your name and enter a valid 8-digit PIN.";
        return;
    }

    // Loading state
    drawButton.disabled = true;
    drawButton.textContent = "Revealing your surprise...";
    statusMessage.textContent = "";

    try {

        // Call the secure Supabase database function
        const { data, error } = await supabaseClient.rpc(
            "draw_my_name",
            {
                p_name: participant,
                p_pin: pin
            }
        );

        if (error) {
            throw error;
        }

        const result = data?.[0];

        if (!result) {
            throw new Error("No response received.");
        }

        if (!result.success) {
            statusMessage.textContent = result.message;
            return;
        }

        // Display only the receiver returned for this participant
        receiverName.textContent = result.receiver_name;

        drawCard.classList.add("hidden");
        resultCard.classList.remove("hidden");

        // Clear PIN from the form
        pinInput.value = "";

    } catch (error) {

        console.error("Drawing error:", error);

        statusMessage.textContent =
            "Something went wrong. Please try again later.";

    } finally {

        drawButton.disabled = false;
        drawButton.textContent = "Draw My Receiver 🎁";

    }

});

// ======================================
// HIDE RESULT
// ======================================

hideButton.addEventListener("click", function() {

    receiverName.textContent = "";

    resultCard.classList.add("hidden");
    drawCard.classList.remove("hidden");

    pinInput.value = "";
    statusMessage.textContent = "";

});

