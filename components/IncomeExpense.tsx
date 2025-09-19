import getIncomeExpense from "@/app/actions/getIncomeExpense";

const IncomeExpense = async () => {
    const { income, expense, error } = await getIncomeExpense();
    
    if (error) {
        return <div className='inc-exp-container'>Error loading data</div>;
    }
    
  return (
    <div className='inc-exp-container'>
      <div>
        <h4>Income</h4>
        <p className='money plus'>${income?.toFixed(2) || '0.00'}</p>
      </div>
      <div>
        <h4>Expense</h4>
        <p className='money minus'>${expense?.toFixed(2) || '0.00'}</p>
      </div>
    </div>
  );
};

export default IncomeExpense;