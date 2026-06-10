const getSLADeadline = (category) => {
    const now = new Date();

    switch (category) {
        case "Open Manhole":
        case "Public Safety":
            now.setHours(now.getHours() + 24);
            break;

        case "Garbage":
            now.setHours(now.getHours() + 48);
            break;

        case "Streetlight":
            now.setHours(now.getHours() + 72);
            break;

        case "Pothole":
            now.setDate(now.getDate() + 7);
            break;

        case "Encroachment":
            now.setDate(now.getDate() + 15);
            break;

        default:
            now.setDate(now.getDate() + 7);
    }

    return now;
};

module.exports = getSLADeadline;