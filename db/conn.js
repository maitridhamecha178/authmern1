const mongoose=require("mongoose");

const DB="mongodb+srv://maitridhamecha:Maitri1708@shoppinglist.dleguen.mongodb.net/Authusers?retryWrites=true&w=majority&appName=ShoppingList"


mongoose.connect(DB,{
    useunifiedTopology:true,
    useNewUrlParser:true
}).then(() => console.log("Database Connected ")).catch((err) => {
    console.log(err);
})