export function getStockData() {
    const now = new Date()

    return {
        name: 'QtechAI',
        sym: 'QTA',
        price: Number((Math.random() * 3).toFixed(2)),
        time: now.toLocaleTimeString().replace(':', '/').replace(':', '/').split(' ')[0]
    }
}
