const ExpenseSchema = require('../models/incomeModel')

exports.addExpense = async (req, res) => {
  const { title, amount, category, description, date } = req.body;
  console.log("userfa;faur",req.user)
  const type = 'expense'

  const income = ExpenseSchema({
    title,
    amount,
    type,
    category,
    description,
    date,
    // createdBy:req.user
  })

  try {
    //validation
    if (!title || !category || !description || !date) {
      return res.status(400).json({ message: 'All fields are required!' })
    }
    if (amount <= 0 || !amount === 'number') {
      return res.status(400).json({ message: 'Amount must be positive' })
    }
    await income.save()
    res.status(200).json({ message: 'Expense added' })
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }

  console.log(income)
}

exports.getExpense = async (req, res) => {
  try {
    const incomes = await ExpenseSchema.find({ type: 'expense' }).sort({
      createdAt: -1,
    })
    res.status(200).json(incomes)
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
}

exports.deleteExpense = async (req, res) => {
  const { id } = req.params
  ExpenseSchema.findByIdAndDelete(id)
    .then((income) => {
      res.status(200).json({ message: 'Expense deleted' })
    })
    .catch((err) => {
      res.status(500).json({ message: 'Server error' })
    })
}
