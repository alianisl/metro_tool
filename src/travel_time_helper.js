// convert GTFS time (HH:MM:SS) to seconds
export function timeToSeconds(time) {
    if (!time) {
        return null;
    }

    const [hours, minutes, seconds] = time.split(':').map(Number);

    return (hours*3600) + (minutes*60) + seconds;
}

// average scheduled travel time between two consecutive stops
export function averageTravelTime(timetable, from_ix, to_ix) {
    const departures = timetable.departure_times.values[from_ix];
    const arrivals = timetable.arrival_times.values[to_ix];
    const durations = [];

    if (!departures || !arrivals) {
        return null;
    }

    const trip_count = Math.min(departures.length, arrivals.length);

    for (let i = 0; i < trip_count; i++) {
        const departure = timeToSeconds(departures[i]);
        const arrival = timeToSeconds(arrivals[i]);

        if (departure === null || arrival === null) {
            continue;
        }

        let duration = arrival - departure;

        if (duration < 0) {
            duration += 24 * 3600;
        }

        if (duration > 0) {
            durations.push(duration);
        }
    }

    return durations.reduce((sum, duration) => sum + duration, 0) / durations.length;
}

// scheduled time from station to station averaged over trips
// (departure here - arrival here) + (arrival at next - departure here)
// = arrival at next - arrival here
export function patternTravelTimes(timetable) {
    const arr_rows = timetable.arrival_times?.values ?? [];
    const arr = arr_rows.map(row => row?.map(timeToSeconds));

    const result = [];
    for (let i = 0; i < arr.length - 1; i++) {
        const arrivals_here = arr[i];
        const arrivals_next = arr[i + 1];

        if ((!arrivals_here) || (!arrivals_next)) {
            result.push(null);
            continue;
        }

        const trip_count = Math.min(arrivals_here.length, arrivals_next.length);
        let sum = 0;
        let count = 0;

        for (let t = 0; t < trip_count; t++) {
            const arrival_here = arrival_here[t];
            const arrival_next = arrival_next[t];
            if ((arrival_here === null) || (arrival_next === null)) {
                continue;
            }

            // includes wait + riding time
            let duration = arrival_next - arrival_here;
            if (duration < 0) {
                duration += 24 * 3600;
            }

            if (duration > 0) {
                sum += duration;
                count++;
            }
        }

        result.push(count > 0 ? sum / count : null);
    }

    return result;
}

export function formatTravelTime(secs) {
    const mins = Math.floor(secs / 60);
    const remaining_secs = Math.round(secs % 60);

    if (mins === 0) {
        return `${remaining_secs} seconds`;
    }

    const hours = Math.floor(mins / 60);
    const remaining_mins = Math.round(mins % 60);

    if (hours === 0) {
        if (remaining_secs === 0) {
            return `${mins} minutes`;
        }
        return `${mins} minutes ${remaining_secs} seconds`;
    }

    if (remaining_mins === 0) {
        return `${hours} hours`;
    }
    return `${hours} hours ${remaining_mins} minutes`;
}
