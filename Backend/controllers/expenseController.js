const xlsx = require('xlsx');
const Expense = require('../models/Expense');



//Add expense source
exports.addExpense = async(req,res)=>{
    const userId = req.user.id;
    
    try{
        const{icon,category,amount,date} = req.body;

        //validation :check for missing feilds
        if(!category ||!amount||!date){
            return res.status(400).json({
                message:"all feilds are required"
            });
        }

        const newExpense =  new Expense({
            userId,
            icon,
            category,
            amount,
            date:new Date(date)
        });

        await newExpense.save();
        res.status(200).json({
            newExpense
        });

    }
    catch(err){
        console.error(err);
        return res.status(500).json({
            message:"server error",
            error:err.message
        })

    }
   
}

//Get all Expense source
exports.getAllExpense = async(req,res)=>{
    const userId = req.user.id;
    try{
        const expense = await Expense.find({userId}).sort({date:-1});
        return res.json(expense);
    }
    catch(err){
        return res.status(500).json({
            message:"Server Error"
        });
    }



}

//Delete Expense source
exports.deleteExpense = async(req,res)=>{

    const userId = req.user.id;
    try{
        await Expense.findByIdAndDelete(req.params.id);
        return res.json({
            message:"Expense deleted successfully"
        });
    }
    catch(err){
        return res.status(500).json({
            message:"server error"
        });
    }

}

// downdload Excel
exports.downloadExpenseExcel = async(req,res)=>{
    const userId  = req.user.id;
    
    try{
        const expense= await Expense.find({userId}).sort({date:-1});
        
        //prepare data for excel

        const data = expense.map((item)=>({
            Category:item.category,
            Amount: item.amount,
            Date: item.date,
        }));

        const wb = xlsx.utils.book_new();
        const ws = xlsx.utils.json_to_sheet(data);
        xlsx.utils.book_append_sheet(wb,ws,"Expense");
        xlsx.writeFile(wb,'expense_details.xlsx');
        res.download('expense_details.xlsx');
    }
    catch(err){
        return res.status(500).json({
            message:"server error"
        })
    }


};

/*
exports.downloadExpenseExcel = async (req, res) => {
  try {
    const userId = req.user.id;
    const expenses = await Expense.find({ userId }).sort({ date: -1 });

    // format dates to readable strings for Excel (simple + predictable)
    const data = expenses.map((e) => ({
      Category: e.category,
      Amount: e.amount,
      Date: e.date ? e.date.toISOString().slice(0, 10) : "", // "YYYY-MM-DD"
    }));

    const wb = xlsx.utils.book_new();
    const ws = xlsx.utils.json_to_sheet(data);

    // optional: set column widths
    ws["!cols"] = [{ wch: 20 }, { wch: 12 }, { wch: 12 }];

    xlsx.utils.book_append_sheet(wb, ws, "Expense");

    // write workbook to a Buffer instead of disk
    const buffer = xlsx.write(wb, { type: "buffer", bookType: "xlsx" });

    // set headers and send
    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="expenses_${userId}_${Date.now()}.xlsx"`
    );
    return res.send(buffer);
  } catch (err) {
    return res.status(500).json({ message: "server error" });
  }
};
*/
