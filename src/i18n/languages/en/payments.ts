export const payments = {
  title: 'Payments',
  tableName: 'Payments',
  detailsTitle: 'Payment Details',
  columns: {
    amount: 'Amount',
    paymentBy: 'Payment By',
    activeSince: 'Active Since',
    status: 'Status',
    paymentMethod: 'Payment Method',
    invoiceId: 'Invoice ID',
    actions: 'Actions',
  },
  statuses: {
    successful: 'Successful',
    failed: 'Failed',
    incomplete: 'Incomplete',
    pending: 'Pending',
  },
  cards: {
    activePayments: 'Active Payments',
    inactivePayments: 'In-active Payments',
    failedPayments: 'Failed Payments',
  },
  filters: {
    date: 'Date',
    allPayments: 'All Payments',
    status: 'Status',
    paymentMethod: 'Payment Method',
  },
}
