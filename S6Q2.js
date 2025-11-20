// Sample data: Array of company objects
const companies = [
    { id: 1, name: "Company A", workforce: 25 },
    { id: 2, name: "Company B", workforce: 50 },
    { id: 3, name: "Company C", workforce: 20 },
    { id: 4, name: "Company D", workforce: 35 },
];
// Use the find method to find the first company with a workforce greater than 30
const companyWithLargeWorkforce = companies.find(company =>
    company.workforce > 30);
if (companyWithLargeWorkforce) {
    console.log(`Found a company with a workforce greater than 30:`);
    console.log(`Company ID: ${companyWithLargeWorkforce.id}`);
    console.log(`Company Name: ${companyWithLargeWorkforce.name}`);
    console.log(`Workforce: ${companyWithLargeWorkforce.workforce}`);
} else {
    console.log("No company found with a workforce greater than 30.");
}