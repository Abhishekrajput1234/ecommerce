const express = require("express")
const {registerUser,loginUser,deleteuser} = require("../controller/userregister")  
const {bulkUploadProducts,getproducts,getcategoryproducts,deleteAllProducts}  = require("../controller/productcontroller")
const getfeatureproducts = require("../controller/featureproducts")
const checkout = require("../controller/checkout")
const {createDeal,getDeals,deletedeal} = require("../controller/deal")
const {trendingproduct,Addtrending} = require("../controller/trending")
const contactuser = require("../controller/contactform")
const AdminController = require("../controller/admin")


const multer = require("multer");

const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 5 * 1024 * 1024
    }
});

var router = express.Router()


router.post("/register",registerUser)
router.post("/login",loginUser)
router.delete("/delete",deleteuser)
router.get("/getfeatureproducts",getfeatureproducts)
router.get("/getcategoryproducts",getcategoryproducts)
router.post(
    "/products",
    upload.single("file"),
    bulkUploadProducts
);
router.get("/getproducts",getproducts)
router.delete("/deleteallproducts", deleteAllProducts);
router.post("/checkout",checkout)
router.post("/deal",createDeal)
router.get("/getdeal",getDeals)
router.delete("/dealdelete", deletedeal)
router.get("/trending", trendingproduct)
//router.delete("/productdelete", deleteproducts)
router.put("/update/:id",Addtrending)
router.post("/contact",contactuser)
router.post("/admin",AdminController)



module.exports=router