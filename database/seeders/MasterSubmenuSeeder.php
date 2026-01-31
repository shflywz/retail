<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class MasterSubmenuSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('master_submenu')->truncate();

        $data = [

            /* ================= SYSTEM CORE ================= */
            1 => [
                'Company Management',
                'Multi Company / Tenant',
                'Multi Branch',
                'Multi Currency',
                'Multi Language',
                'Timezone',
                'Fiscal Year',
                'Numbering Engine',
                'Approval Engine',
                'Workflow Engine',
                'Rule Engine',
                'Notification Engine',
                'Scheduler / Job Queue',
                'Audit Engine',
                'Logging Engine',
                'Feature Toggle',
                'License Management',
            ],

            /* ================= MASTER DATA GLOBAL ================= */
            2 => [
                'Product Master',
                'Product Type',
                'Product Attribute Engine',
                'Variant Generator',
                'SKU Generator',
                'Barcode Engine',
                'Serial Number Engine',
                'Batch / Lot Engine',
                'Expiry Engine',
                'Unit Conversion',
                'Price Engine',
                'Cost Engine',
                'Margin Rule',
                'Product Lifecycle',
                'Customer',
                'Supplier',
                'Vendor',
                'Principal',
                'Distributor',
                'Franchisee',
                'Reseller',
                'Dropshipper',
                'Courier / Logistic Partner',
                'Bank / Financial Institution',
                'Store',
                'Warehouse',
                'Dark Store',
                'Fulfillment Center',
                'Department',
                'Cost Center',
                'Profit Center',
                'Channel',
            ],

            /* ================= INVENTORY & SUPPLY CHAIN ================= */
            3 => [
                'Inventory Engine',
                'Stock Ledger',
                'Stock Ownership',
                'Stock Valuation',
                'Reserved Stock',
                'Virtual Stock',
                'Consignment Stock',
                'Vendor Managed Inventory',
                'Safety Stock',
                'Min–Max Rule',
                'Inbound',
                'Outbound',
                'Putaway',
                'Picking Strategy',
                'Packing',
                'Cross Docking',
                'Cycle Count',
                'Full Stock Opname',
                'Location Management',
                'Cold Storage',
                'Hazardous Goods',
                'Demand Forecast',
                'Supply Planning',
                'Replenishment Engine',
                'Lead Time Analysis',
                'Distribution Planning',
                'Inter-Branch Transfer',
                'Drop Shipment',
            ],

            /* ================= SALES & CHANNEL ================= */
            4 => [
                'Quotation',
                'Sales Order',
                'POS Transaction',
                'Mobile POS',
                'Self Checkout',
                'Online Order',
                'Subscription Billing',
                'Preorder',
                'Backorder',
                'Installment',
                'Credit Sales',
                'B2B Sales',
                'B2C Sales',
                'Omnichannel Sales',
                'Dynamic Pricing',
                'Tier Pricing',
                'Customer Based Pricing',
                'Channel Pricing',
                'Time Based Pricing',
                'Promotion Engine',
                'Voucher Engine',
                'Loyalty Engine',
                'Cashback Engine',
                'Point Engine',
                'Cash',
                'Bank Transfer',
                'Credit Card',
                'Debit Card',
                'QR',
                'E-Wallet',
                'PayLater',
                'Gift Card',
                'Store Credit',
                'Split Payment',
                'Partial Payment',
            ],

            /* ================= FINANCE ================= */
            5 => [
                'General Ledger',
                'Sub Ledger',
                'Auto Journal Mapping',
                'Multi Book',
                'Multi Currency Accounting',
                'Accrual & Deferral',
                'Period Closing',
                'Consolidation',
                'Cash Management',
                'Bank Management',
                'Reconciliation',
                'Forecast Cashflow',
                'Tax Engine',
                'VAT / GST / PPN',
                'Sales Tax',
                'Withholding Tax',
                'Multi Country Tax Rule',
                'Tax Reporting',
                'E-Faktur / E-Invoice',
            ],

            /* ================= PEOPLE & OPERATIONS ================= */
            6 => [
                'Employee Master',
                'Role & Grade',
                'Shift Scheduling',
                'Attendance',
                'Overtime',
                'Commission',
                'Incentive',
                'Payroll Integration',
                'Opening / Closing',
                'Shift Control',
                'Cash Drawer',
                'Fraud Detection',
                'Exception Handling',
                'Incident Management',
            ],

            /* ================= DATA & ANALYTICS ================= */
            7 => [
                'Operational Report',
                'Financial Report',
                'Compliance Report',
                'Audit Report',
                'KPI Engine',
                'Margin Analysis',
                'Basket Analysis',
                'Customer Behavior',
                'Demand Pattern',
                'ABC Analysis',
                'GMROI',
                'Demand Prediction',
                'Price Optimization',
                'Promotion Effectiveness',
                'Churn Prediction',
                'Fraud Detection',
            ],

            /* ================= INTEGRATION ================= */
            8 => [
                'Marketplace Integration',
                'Logistic API',
                'Payment Gateway',
                'Bank API',
                'Government System',
                'Accounting External',
                'ERP External',
                'Webhook Engine',
                'API Gateway',
                'Event Bus',
            ],

            /* ================= PLUGIN ================= */
            9 => [
                'Pharmacy Extension',
                'F&B Extension',
                'Fashion Extension',
                'Automotive Extension',
                'Electronics Extension',
                'Service Retail Extension',
            ],
        ];

        foreach ($data as $mmid => $submenus) {
            $order = 1;

            foreach ($submenus as $name) {
                DB::table('master_submenu')->insert([
                    'mmid'          => $mmid,
                    'msid_parent'   => null,
                    'name'          => $name,
                    'icon'          => null,
                    'link_type'     => 'route',
                    'route_name'    => null,
                    'url'           => null,
                    'target'        => '_self',
                    'sort_order'    => $order++,
                    'is_active'     => true,
                    'is_expandable' => false,
                    'created_by'    => 1,
                    'created_time'  => now(),
                ]);
            }
        }
    }
}
