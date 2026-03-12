/**
 * Generates a stock adjustment file for the specified parameters.
 *
 * @param {string} adjustmentType - The type of stock adjustment (e.g., 'increase', 'decrease').
 * @param {array} stockItems - An array of stock items to adjust.
 * @param {string} fileName - The name of the generated file (default: 'StockAdjustmentFile.txt').
 * @throws {Error} Throws an error if parameters are invalid.
 *
 * @returns {string} The path to the generated stock adjustment file.
 */
function generateStockAdjustmentFile(adjustmentType, stockItems, fileName = 'StockAdjustmentFile.txt') {
    // Validate input parameters
    if (typeof adjustmentType !== 'string' || !Array.isArray(stockItems) || stockItems.length === 0) {
        throw new Error('Invalid parameters: adjustmentType must be a string and stockItems must be a non-empty array.');
    }

    const validAdjustmentTypes = ['increase', 'decrease'];
    if (!validAdjustmentTypes.includes(adjustmentType)) {
        throw new Error(`Invalid adjustmentType. Valid types are: ${validAdjustmentTypes.join(', ')}.`);
    }

    // Prepare the content for the stock adjustment file
    let fileContent = `Stock Adjustment File - ${new Date().toISOString()}

Adjustment Type: ${adjustmentType}

Stock Items:
`;

    stockItems.forEach(item => {
        if (typeof item !== 'object' || !item.name || !item.amount) {
            throw new Error('Each stock item must be an object with name and amount properties.');
        }
        fileContent += `- ${item.name}: ${item.amount} \n`;
    });

    // Here you might add logic to save the file to your desired location in your application
    // For example: saveToFile(fileName, fileContent);

    return fileName; // Returning file name as a placeholder to indicate success
}