// ======================================
// ODDSZONE - MAIN JAVASCRIPT
// Demo project using virtual coins only
// ======================================

// WALLET DATA
let balance = 10000;
let selectedBets = [];
let transactions = [];

// ======================================
// WALLET AND DASHBOARD
// ======================================

function updateWallet() {
    const walletBalance = document.getElementById("wallet-balance");

    if (walletBalance) {
        walletBalance.textContent = balance.toLocaleString();
    }
}

function updateDashboard() {
    const dashboardBalance = document.getElementById("dashboard-balance");
    const dashboardBets = document.getElementById("dashboard-bets");

    if (dashboardBalance) {
        dashboardBalance.textContent = balance.toLocaleString();
    }

    if (dashboardBets) {
        dashboardBets.textContent = selectedBets.length;
    }
}

// ======================================
// SELECT ODDS
// ======================================

function selectOdds(match, selection, odds) {
    odds = Number(odds);

    if (!Number.isFinite(odds) || odds <= 0) {
        alert("Invalid demo odds!");
        return;
    }

    const existingBet = selectedBets.findIndex(
        bet => bet.match === match
    );

    const newBet = {
        match: match,
        selection: selection,
        odds: odds
    };

    if (existingBet !== -1) {
        selectedBets[existingBet] = newBet;
    } else {
        selectedBets.push(newBet);
    }

    updateBetSlip();
    updateDashboard();
}

// ======================================
// BET SLIP
// ======================================

function updateBetSlip() {
    const betList = document.getElementById("bet-list");
    const totalOddsElement = document.getElementById("total-odds");

    if (!betList) return;

    betList.innerHTML = "";

    if (selectedBets.length === 0) {
        betList.innerHTML = "<li>No selections yet.</li>";

        if (totalOddsElement) {
            totalOddsElement.textContent = "1.00";
        }

        calculateReturn();
        return;
    }

    selectedBets.forEach(function(bet, index) {
        const item = document.createElement("li");

        item.innerHTML = `
            <strong>${bet.match}</strong><br>
            Selection: ${bet.selection}<br>
            Odds: ${bet.odds.toFixed(2)}
            <button onclick="removeBet(${index})">Remove</button>
        `;

        betList.appendChild(item);
    });

    const combinedOdds = selectedBets.reduce(
        (total, bet) => total * bet.odds,
        1
    );

    if (totalOddsElement) {
        totalOddsElement.textContent = combinedOdds.toFixed(2);
    }

    calculateReturn();
}

function removeBet(index) {
    selectedBets.splice(index, 1);

    updateBetSlip();
    updateDashboard();
}

function clearAllBets() {
    selectedBets = [];

    updateBetSlip();
    updateDashboard();
}

// ======================================
// POTENTIAL RETURN
// ======================================

function calculateReturn() {
    const stakeInput = document.getElementById("stake-amount");
    const returnElement = document.getElementById("potential-return");

    if (!stakeInput || !returnElement) return;

    const stake = Number(stakeInput.value);

    const combinedOdds = selectedBets.reduce(
        (total, bet) => total * bet.odds,
        1
    );

    const potentialReturn = stake > 0
        ? stake * combinedOdds
        : 0;

    returnElement.textContent =
        potentialReturn.toFixed(2);
}

// ======================================
// PLACE DEMO BET
// ======================================

function placeDemoBet() {
    if (selectedBets.length === 0) {
        alert("Please select an odd first!");
        return;
    }

    const stakeInput = document.getElementById("stake-amount");
    const stake = Number(stakeInput.value);

    if (!Number.isFinite(stake) || stake <= 0) {
        alert("Enter a valid demo stake!");
        return;
    }

    if (stake > balance) {
        alert("Insufficient demo coins!");
        return;
    }

    const combinedOdds = selectedBets.reduce(
        (total, bet) => total * bet.odds,
        1
    );

    const potentialReturn = stake * combinedOdds;

    balance -= stake;

    transactions.unshift({
        description: "Demo prediction placed",
        amount: stake,
        date: new Date().toLocaleString()
    });

    selectedBets = [];
    stakeInput.value = "";

    updateWallet();
    updateDashboard();
    updateBetSlip();
    updateTransactionHistory();

    alert(
        "Demo prediction placed!\nPotential return: " +
        potentialReturn.toFixed(2) +
        " demo coins."
    );
}

// ======================================
// ADD DEMO COINS
// ======================================

function depositDemoCoins() {
    const modal = document.getElementById("coin-modal");

    document.getElementById("coin-modal-title").textContent =
        "Add Demo Coins";

    modal.dataset.action = "deposit";
    modal.style.display = "flex";

    document.getElementById("coin-amount").value = "";
}


// ======================================
// WITHDRAW DEMO COINS
// ======================================
function withdrawDemoCoins() {
    const modal = document.getElementById("coin-modal");

    document.getElementById("coin-modal-title").textContent =
        "Withdraw Demo Coins";

    modal.dataset.action = "withdraw";
    modal.style.display = "flex";

    document.getElementById("coin-amount").value = "";
}

// ======================================
// TRANSACTION HISTORY
// ======================================

function updateTransactionHistory() {
    const history = document.getElementById("transactions-list");

    if (!history) return;

    history.innerHTML = "";

    if (transactions.length === 0) {
        history.innerHTML = "<li>No transactions yet.</li>";
        return;
    }

    transactions.forEach(function(transaction) {
        const item = document.createElement("li");

        item.textContent =
            transaction.description +
            " | " +
            transaction.amount.toLocaleString() +
            " demo coins | " +
            transaction.date;

        history.appendChild(item);
    });
}

// ======================================
// MATCH CATEGORY FILTERS
// ======================================

function filterMatches(category, button) {
    const matchCards = document.querySelectorAll(".match-card");

    matchCards.forEach(function(card) {
        const cardCategory = (
            card.dataset.category || ""
        ).toLowerCase();

        const isLive = (
            card.dataset.live || ""
        ).toLowerCase() === "true";

        let showCard = false;

        if (category === "all") {
            showCard = true;
        } else if (category === "live") {
            showCard = isLive;
        } else {
            showCard = cardCategory === category.toLowerCase();
        }

        card.style.display = showCard ? "" : "none";
    });

    if (button) {
        document.querySelectorAll(".category-buttons button")
            .forEach(function(item) {
                item.classList.remove("active");
            });

        button.classList.add("active");
    }
}

// ======================================
// SEARCH MATCHES
// ======================================

function searchMatches() {
    const searchInput = document.getElementById("match-search");

    if (!searchInput) return;

    const searchText = searchInput.value.toLowerCase();

    document.querySelectorAll(".match-card").forEach(function(card) {
        const matchName = card.textContent.toLowerCase();

        card.style.display = matchName.includes(searchText)
            ? ""
            : "none";
    });
}

function clearMatchSearch() {
    const searchInput = document.getElementById("match-search");

    if (searchInput) {
        searchInput.value = "";
    }

    searchMatches();
}

// ======================================
// MATCH DETAILS
// ======================================

function viewMatchDetails(match) {
    const matchCards = document.querySelectorAll(".match-card");

    let selectedCard = null;

    matchCards.forEach(function(card) {
        const title = card.querySelector("h3");

        if (title && title.textContent.trim() === match) {
            selectedCard = card;
        }
    });

    if (!selectedCard) return;

    const category = selectedCard.dataset.category || "Unknown";

    const dateElement = selectedCard.querySelector(".match-date");
    const timeElement = selectedCard.querySelector(".match-time");
    const statusElement = selectedCard.querySelector(".match-status");

    document.getElementById("details-match-name").textContent = match;
    document.getElementById("details-category").textContent =
        "Category: " + category;

    document.getElementById("details-date").textContent =
        dateElement ? dateElement.textContent : "Not available";

    document.getElementById("details-time").textContent =
        timeElement ? timeElement.textContent : "Not available";

    document.getElementById("details-status").textContent =
        "Status: " + (statusElement ? statusElement.textContent : "Not available");

    document.getElementById("match-details-modal").style.display = "flex";
}

function closeMatchDetails() {
    const modal = document.getElementById("match-details-modal");

    if (modal) {
        modal.style.display = "none";
    }
}

// ======================================
// INITIAL PAGE UPDATE
// ======================================

document.addEventListener("DOMContentLoaded", function() {
    updateWallet();
    updateDashboard();
    updateBetSlip();
    updateTransactionHistory();
});
function confirmCoinAction() {
    const amount = Number(
        document.getElementById("coin-amount").value
    );

    const modal = document.getElementById("coin-modal");
    const action = modal.dataset.action;

    if (!Number.isFinite(amount) || amount <= 0) {
        alert("Enter a valid amount!");
        return;
    }

    if (action === "withdraw" && amount > balance) {
        alert("Insufficient demo coins!");
        return;
    }

    if (action === "deposit") {
        balance += amount;
    } else if (action === "withdraw") {
        balance -= amount;
    }

    transactions.unshift({
        description: action === "deposit"
            ? "Demo coins added"
            : "Demo coins withdrawn",
        amount: amount,
        date: new Date().toLocaleString()
    });

    updateWallet();
    updateDashboard();
    updateTransactionHistory();

    closeCoinModal();

    alert("Transaction successful!");
}

function closeCoinModal() {
    document.getElementById("coin-modal").style.display = "none";
}