// Sample array of companies with id and workforce properties
const companies = [
    { id: 1, name: "Company A", workforce: 25 },
    { id: 2, name: "Company B", workforce: 40 },
    { id: 3, name: "Company C", workforce: 50 },
    { id: 4, name: "Company D", workforce: 15 }
];
// Function to find company with workforce greater than 30
function findCompanyById(workforceThreshold) {
    // Using the find() method to search for a company by workforce
    const company = companies.find(company => company.workforce >
        workforceThreshold);
    return company;
}
// Find a company with workforce greater than 30
const companyWithLargeWorkforce = findCompanyById(30);
// Check the result
if (companyWithLargeWorkforce) {
    console.log(`Company with workforce greater than 30:`);
    console.log(`ID: ${companyWithLargeWorkforce.id}`);
    console.log(`Name: ${companyWithLargeWorkforce.name}`);
    console.log(`Workforce: ${companyWithLargeWorkforce.workforce}`);
} else {
    console.log('No company found with workforce greater than 30.');
}