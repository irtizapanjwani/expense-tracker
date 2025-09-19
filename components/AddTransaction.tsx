"use client";
import { useRef } from "react";
import addTransaction from "@/app/actions/addTransaction";
import { toast } from 'react-toastify';

const AddTransaction = () => {
    const formref = useRef<HTMLFormElement>(null);
    const clientAction = async (formData: FormData) => {
        const { data, error } = await addTransaction(formData);

        if (error) {
            toast.error(error);
        } else {
            toast.success('Transaction Added Successfully!');
            console.log(data);
            formref.current?.reset();
        }
    }

    return (
        <>
            <h3>Add Transactions</h3>
            <form ref={formref} action={clientAction}>
                <div className="form-control">
                    <label htmlFor="text">Text</label>
                    <input type="text" id="text" name="text" placeholder="Enter Text..." />
                </div>
                <div className="form-control">
                    <label htmlFor="amount">Amount <br /> (negative -expense, positive -income)</label>
                    <input
                        type="number"
                        name="amount"
                        id="amount"
                        placeholder="Enter Amount..."
                        step='0.01'
                    />
                </div>
                <button className="btn">Add Transaction</button>
            </form>
        </>
    );
}

export default AddTransaction