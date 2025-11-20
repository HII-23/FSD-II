// Array of companies with id and workforce properties
const companies = [
    { id: 1, name: 'Company A', workforce: 25 },
    { id: 2, name: 'Company B', workforce: 50 },
    { id: 3, name: 'Company C', workforce: 100 },
    { id: 4, name: 'Company D', workforce: 10 },
];
// Function to find the company by id and workforce greater than 30
function findCompanyByIdAndWorkforce(id) {
    // Find the company with a specific id and workforce greater than 30
    const company = companies.find(company => company.id === id &&
        company.workforce > 30);
    return company;
}
// Example: Find company with id 2 and workforce greater than 30
const company = findCompanyByIdAndWorkforce(2);
// Display the result
if (company) {
    console.log(`Found company: ${company.name} with workforce:
${company.workforce}`);
} else {
    console.log('No company found with the given conditions');
}