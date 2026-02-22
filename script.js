const input = document.getElementById('monthlySalary');
const select = document.getElementById('currencySelect');

// Approximate static exchange rates to USD
const exchangeRates = {
    USD: 1,
    EUR: 0.92,
    GBP: 0.79,
    INR: 83.50,
    JPY: 155.00,
    CAD: 1.36,
    AUD: 1.52
};

// Approximate price in USD per Gram
const GOLD_PRICE_USD_PER_GRAM = 74.00;
const SILVER_PRICE_USD_PER_GRAM = 0.90;

const quotes = [
    "Your limitation—it's only your imagination.",
    "Great things never come from comfort zones.",
    "Every second is a chance to turn it all around.",
    "Invest in yourself. It pays the best interest.",
    "Your worth is determined by you, not your paycheck.",
    "Small consistent steps lead to massive results.",
    "Believe you can and you're halfway there.",
    "Don't watch the clock; do what it does. Keep going.",
    "Focus on building value, the wealth will follow."
];

const elements = {
    quote: document.getElementById('inspirationQuote'),
    yearly: document.getElementById('yearlyVal'),
    monthly: document.getElementById('monthlyVal'),
    daily: document.getElementById('dailyVal'),
    hourly: document.getElementById('hourlyVal'),
    minute: document.getElementById('minuteVal'),
    second: document.getElementById('secondVal'),
    yearlyUsd: document.getElementById('yearlyUsd'),
    monthlyUsd: document.getElementById('monthlyUsd'),
    dailyUsd: document.getElementById('dailyUsd'),
    hourlyUsd: document.getElementById('hourlyUsd'),
    minuteUsd: document.getElementById('minuteUsd'),
    secondUsd: document.getElementById('secondUsd'),
    gold: document.getElementById('goldVal'),
    yearlyGold: document.getElementById('yearlyGoldVal'),
    silver: document.getElementById('silverVal'),
    yearlySilver: document.getElementById('yearlySilverVal')
};

const formatCurrency = (value, currencyCode) => {
    return new Intl.NumberFormat(undefined, {
        style: 'currency',
        currency: currencyCode,
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(value);
};

const formatSmallCurrency = (value, currencyCode) => {
    return new Intl.NumberFormat(undefined, {
        style: 'currency',
        currency: currencyCode,
        minimumFractionDigits: 4,
        maximumFractionDigits: 4
    }).format(value);
};

const updateValues = (monthly) => {
    // We break down the time continuously based on standard annualized rates
    // 1 Month = input
    // 1 Year = Month * 12
    // 1 Day = Year / 365
    // 1 Hour = Day / 24
    // 1 Minute = Hour / 60
    // 1 Second = Minute / 60

    let yearly = 0;
    let daily = 0;
    let hourly = 0;
    let minute = 0;
    let second = 0;

    if (monthly > 0) {
        yearly = monthly * 12;
        daily = yearly / 365;
        hourly = daily / 24;
        minute = hourly / 60;
        second = minute / 60;
    }

    const currentCurrency = select.value;
    const rateToUsd = exchangeRates[currentCurrency] || 1;

    elements.yearly.textContent = formatCurrency(yearly, currentCurrency);
    elements.monthly.textContent = formatCurrency(monthly, currentCurrency);
    elements.daily.textContent = formatCurrency(daily, currentCurrency);
    elements.hourly.textContent = formatCurrency(hourly, currentCurrency);
    elements.minute.textContent = formatSmallCurrency(minute, currentCurrency);
    elements.second.textContent = formatSmallCurrency(second, currentCurrency);

    // Update USD equivalents
    if (currentCurrency === 'USD') {
        elements.yearlyUsd.textContent = "";
        elements.monthlyUsd.textContent = "";
        elements.dailyUsd.textContent = "";
        elements.hourlyUsd.textContent = "";
        elements.minuteUsd.textContent = "";
        elements.secondUsd.textContent = "";
    } else {
        elements.yearlyUsd.textContent = `~ ${formatCurrency(yearly / rateToUsd, 'USD')}`;
        elements.monthlyUsd.textContent = `~ ${formatCurrency(monthly / rateToUsd, 'USD')}`;
        elements.dailyUsd.textContent = `~ ${formatCurrency(daily / rateToUsd, 'USD')}`;
        elements.hourlyUsd.textContent = `~ ${formatCurrency(hourly / rateToUsd, 'USD')}`;
        elements.minuteUsd.textContent = `~ ${formatSmallCurrency(minute / rateToUsd, 'USD')}`;
        elements.secondUsd.textContent = `~ ${formatSmallCurrency(second / rateToUsd, 'USD')}`;
    }

    // Update Gold and Silver (based on USD values)
    const monthlyUsdValue = monthly / rateToUsd;
    const yearlyUsdValue = yearly / rateToUsd;

    if (monthly > 0) {
        const goldGrams = monthlyUsdValue / GOLD_PRICE_USD_PER_GRAM;
        const silverGrams = monthlyUsdValue / SILVER_PRICE_USD_PER_GRAM;

        const yearlyGoldGrams = yearlyUsdValue / GOLD_PRICE_USD_PER_GRAM;
        const yearlySilverGrams = yearlyUsdValue / SILVER_PRICE_USD_PER_GRAM;

        // Format to 2 decimal places with "g"
        elements.gold.textContent = `${goldGrams.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}g / mo`;
        elements.silver.textContent = `${silverGrams.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}g / mo`;

        elements.yearlyGold.textContent = `${yearlyGoldGrams.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}g / yr`;
        elements.yearlySilver.textContent = `${yearlySilverGrams.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}g / yr`;
    } else {
        elements.gold.textContent = "0g";
        elements.silver.textContent = "0g";
        elements.yearlyGold.textContent = "";
        elements.yearlySilver.textContent = "";
    }

    // Update quote dynamically to keep it fresh
    if (monthly > 0) {
        // Use a deterministic pseudo-random tie to the value so it changes smoothly
        const quoteIndex = Math.floor(monthly) % quotes.length;

        if (elements.quote.dataset.currentIndex != quoteIndex) {
            elements.quote.style.opacity = 0;
            elements.quote.style.transform = 'translateY(-10px)';

            setTimeout(() => {
                elements.quote.textContent = `"${quotes[quoteIndex]}"`;
                elements.quote.dataset.currentIndex = quoteIndex;
                elements.quote.style.opacity = 0.8;
                elements.quote.style.transform = 'translateY(0)';
            }, 400);
        }
    } else {
        elements.quote.textContent = `"Enter your salary to see your potential."`;
        elements.quote.dataset.currentIndex = -1;
    }
};

input.addEventListener('input', (e) => {
    // Limit input length to prevent layout breaking
    if (e.target.value.length > 15) {
        e.target.value = e.target.value.slice(0, 15);
    }
    const val = parseFloat(e.target.value) || 0;
    updateValues(val);
});

select.addEventListener('change', () => {
    const val = parseFloat(input.value) || 0;
    updateValues(val);
});

// Initial state
updateValues(0);
