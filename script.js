document.addEventListener('DOMContentLoaded', () => {
    // Target Date: May 5, 2026, 00:00:00 in Thailand Time (UTC+7)
    // Midnight in Bangkok (UTC+7) is 17:00:00 UTC on the previous day (May 4th)
    const targetDate = new Date(Date.UTC(2026, 4, 4, 17, 0, 0));

    // DOM Elements
    const currentTimeEl = document.getElementById('current-time');
    const totalHoursEl = document.getElementById('total-hours');
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    function padZero(num) {
        return num.toString().padStart(2, '0');
    }

    function updateTimer() {
        const now = new Date();
        
        // --- Calculate Current Thailand Time ---
        // We can use Intl.DateTimeFormat to cleanly get the exact time in Asia/Bangkok
        const options = { 
            timeZone: 'Asia/Bangkok', 
            hour: 'numeric', 
            minute: 'numeric', 
            second: 'numeric',
            hourCycle: 'h23'
        };
        const formatter = new Intl.DateTimeFormat('en-US', options);
        // This will format as "HH:MM:SS" (or similar depending on node/browser implementation, usually standard)
        // We'll extract parts to ensure it matches our HH:MM:SS layout
        const parts = formatter.formatToParts(now);
        let thHour = '00', thMinute = '00', thSecond = '00';
        parts.forEach(part => {
            if (part.type === 'hour') thHour = padZero(part.value);
            if (part.type === 'minute') thMinute = padZero(part.value);
            if (part.type === 'second') thSecond = padZero(part.value);
        });
        
        currentTimeEl.textContent = `${thHour}:${thMinute}:${thSecond}`;
        
        // --- Calculate Countdown ---
        const diff = targetDate.getTime() - now.getTime();
        
        if (diff <= 0) {
            // Target reached
            totalHoursEl.textContent = "0";
            daysEl.textContent = "00";
            hoursEl.textContent = "00";
            minutesEl.textContent = "00";
            secondsEl.textContent = "00";
            return;
        }
        
        // Calculate Total Hours (can be a large number like 9000+)
        const totalHours = diff / (1000 * 60 * 60);
        // Floor it for the big display so it ticks down accurately hour by hour
        totalHoursEl.textContent = Math.floor(totalHours).toLocaleString();
        
        // Calculate breakdown
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        
        // Update DOM
        daysEl.textContent = padZero(days);
        hoursEl.textContent = padZero(hours);
        minutesEl.textContent = padZero(minutes);
        secondsEl.textContent = padZero(seconds);
    }

    // Initial call
    updateTimer();
    
    // Update every second
    setInterval(updateTimer, 1000);
});
