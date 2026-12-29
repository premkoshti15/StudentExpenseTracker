import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Layout from "../../components/Layout";
import "./Receipt.css";

const Receipt = () => {
    const { state } = useLocation();
    const navigate = useNavigate();
    const { user } = useAuth();

    const expense = state?.expense;

    if (!expense) {
        return (
            <Layout role="student" title="Expense Voucher">
                <div className="receipt-missing">
                    <h2>Receipt Not Available</h2>
                    <p>Please open a transaction from your Expense History.</p>
                    <button onClick={() => navigate("/student/history")}>
                        Back to History
                    </button>
                </div>
            </Layout>
        );
    }

    const formatDate = (date) => {
        if (!date) return "N/A";

        const parsedDate = new Date(date);

        if (isNaN(parsedDate.getTime())) return "N/A";

        return parsedDate.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "long",
            year: "numeric",
        });
    };

    const studentName =
        user?.name ||
        user?.fullName ||
        user?.username ||
        "Student";

    const transactionId = expense._id || "N/A";

    return (
        <Layout role="student" title="Official Expense Voucher">

            <div className="receipt-page-container">

                <div className="receipt-top-actions">
                    <button
                        className="receipt-back-btn"
                        onClick={() => navigate("/student/history")}
                    >
                        ← Back to History
                    </button>

                    <button
                        className="receipt-print-btn"
                        onClick={() => window.print()}
                    >
                        🖨️ Print Voucher
                    </button>
                </div>

                <div className="receipt-print-area">

                    <div className="receipt-page-card">

                        {/* Receipt Header */}
                        <div className="receipt-page-header">

                            <div className="receipt-brand">
                                <div className="receipt-brand-icon">🎓</div>

                                <div>
                                    <h2>Skool <span>Time</span></h2>
                                    <p>STUDENT EXPENSE TRACKER</p>
                                </div>
                            </div>

                            <div className="receipt-official-label">
                                OFFICIAL VOUCHER
                                <span>Digital Expense Record</span>
                            </div>

                        </div>

                        {/* Main Receipt */}
                        <div className="receipt-main-content">

                            <div className="receipt-success-icon">
                                ✓
                            </div>

                            <span className="receipt-currency">
                                TRANSACTION AMOUNT
                            </span>

                            <h1>
                                ₹{Number(expense.amount || 0).toLocaleString("en-IN")}
                            </h1>

                            <div className="receipt-verified">
                                ✓ VERIFIED EXPENSE RECORD
                            </div>

                            <p className="receipt-thankyou">
                                Your transaction has been recorded successfully.
                            </p>

                        </div>

                        {/* Transaction Details */}
                        <div className="receipt-information">

                            <div className="receipt-section-heading">
                                <span>01</span>
                                Transaction Information
                            </div>

                            <div className="receipt-information-row">
                                <span>Transaction ID</span>
                                <strong className="receipt-transaction-id">
                                    {transactionId}
                                </strong>
                            </div>

                            <div className="receipt-information-row">
                                <span>Description / Purpose</span>
                                <strong>{expense.title || "N/A"}</strong>
                            </div>

                            <div className="receipt-information-row">
                                <span>Category</span>
                                <strong>
                                    {expense.category || "Other"}
                                </strong>
                            </div>

                            <div className="receipt-information-row">
                                <span>Date of Expenditure</span>
                                <strong>{formatDate(expense.date)}</strong>
                            </div>

                            {expense.note && (
                                <div className="receipt-information-row">
                                    <span>Memo / Remarks</span>
                                    <strong>{expense.note}</strong>
                                </div>
                            )}

                            <div className="receipt-section-heading receipt-student-heading">
                                <span>02</span>
                                Student Information
                            </div>

                            <div className="receipt-information-row">
                                <span>Student Name</span>
                                <strong>{studentName}</strong>
                            </div>

                            <div className="receipt-information-row">
                                <span>Accounting Ledger</span>
                                <strong>Student Personal Account</strong>
                            </div>

                            <div className="receipt-information-row">
                                <span>Record Status</span>
                                <strong className="receipt-status-text">
                                    Successfully Recorded
                                </strong>
                            </div>

                        </div>

                        {/* Footer */}
                        <div className="receipt-page-footer">

                            <div className="receipt-footer-seal">
                                ✓
                            </div>

                            <h3>Thank You!</h3>

                            <p>
                                This is a digitally generated expense voucher
                                from Skool Time Student Expense Tracker.
                            </p>

                            <div className="receipt-footer-line"></div>

                            <span>
                                SKOOL TIME • STUDENT FINANCIAL MANAGEMENT
                            </span>

                        </div>

                    </div>

                </div>

            </div>

        </Layout>
    );
};

export default Receipt;