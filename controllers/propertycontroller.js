exports.AllPropertyController = async(req, res)=>{
    const userId = req.payload   
    console.log(userId);

    try {
        const products = await products.find({userId})
        if(products){
            res.status(200).json(products)
        }
        else{
            res.status(406).json("No Products")
        }
        
    } catch (error) {
        res.status(401).json(error)
    }
}