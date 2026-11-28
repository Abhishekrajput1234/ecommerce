const XLSX = require("xlsx");
const productlist = require("../model/productlist");

const bulkUploadProducts = async (req, res) => {
    try {

        // Check file
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload an Excel file"
            });
        }

        // Read Excel file
        const workbook = XLSX.read(req.file.buffer, {
            type: "buffer"
        });

        // Get first sheet
        const sheetName = workbook.SheetNames[0];

        const sheet = workbook.Sheets[sheetName];

        // Convert Excel into JSON
        const products = XLSX.utils.sheet_to_json(sheet);

        // Check data
        if (products.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Excel file is empty"
            });
        }

        console.log("Excel Products:", products);

        // Save products in MongoDB
        const savedProducts = await productlist.insertMany(products);

        res.status(201).json({
            success: true,
            message: "Products uploaded successfully",
            totalImported: savedProducts.length
        });

    } catch (error) {

        console.log("Bulk Upload Error:", error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};



const getproducts = async (req, res) => {

    try {

        // 1. Get pagination values
        const page = Math.max(1, Number(req.query.page) || 1);

        const limit = Math.min(
            50,
            Math.max(1, Number(req.query.limit) || 8)
        );

        // 2. Get category from URL
        const category = req.query.category;

        // 3. Create filter object
        let filter = {};

        // 4. Check category
        if (category) {

            const allowedCategories = [
                "Boys",
                "Girls",
                "Electronics"
            ];

            if (!allowedCategories.includes(category)) {

                return res.status(400).json({
                    success: false,
                    message: "Invalid category"
                });

            }

            filter.category = category;

        }

        // 5. Calculate skip
        const skip = (page - 1) * limit;

        // 6. Count products according to category
        const totalProducts = await productlist.countDocuments(filter);

        // 7. Calculate total pages
        const totalPages = Math.ceil(totalProducts / limit);

        // 8. Fetch products
        const productget = await productlist
            .find(filter)
            .sort({ _id: 1 })
            .skip(skip)
            .limit(limit);

        // 9. Send response
        return res.status(200).json({

            success: true,

            message: category
                ? `${category} products fetched successfully`
                : "All products fetched successfully",

            productget,
            currentPage: page,
            totalPages,
            totalProducts

        });

    } catch (error) {

        console.log("Get Products Error:", error);

        return res.status(500).json({

            success: false,
            message: error.message

        });

    }

};



// category products

const getcategoryproducts = async (req,res)=>{

    try{

        // 1.  define all categories 

        const categories = ["Boys","Girls","Electronics"]

         // 2. Count products in each category
        const categoryData = await Promise.all(

            categories.map(async (category) => {

                const totalProducts = await productlist.countDocuments({
                    category: category
                });

                // 3. Return category details
                return {
                    category: category,
                    totalProducts: totalProducts
                };

            })

        );


        // 4. Send response
        return res.status(200).json({

            success: true,
            message: "Categories fetched successfully",
            categories: categoryData

        });



    }

   catch (error) {

        console.log("Get Categories Error:", error);

        return res.status(500).json({

            success: false,
            message: "Failed to fetch categories",
            error: error.message

        });

    }

};









// Delete ALL products
const deleteAllProducts = async (req, res) => {
    try {
        const result = await productlist.deleteMany({});

        res.status(200).json({
            success: true,
            message: "All products deleted successfully",
            totalDeleted: result.deletedCount
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Error occurred while deleting products",
            error: err.message
        });
    }
};




module.exports = {
    bulkUploadProducts,
    getproducts,
    getcategoryproducts,
    deleteAllProducts
    
};