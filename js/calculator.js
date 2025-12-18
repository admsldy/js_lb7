
class GiftPackagingCalculator {
    // initializes the calculator with prices 
    constructor() {
        this.packagingPrices = {
            'gift': 50,
            'premium': 100,
            'eco': 30,
            'luxury': 120
        };

        this.servicePrices = {
            'card': 25,
            'ribbon': 20,
            'exlibris': 40,
            'bookmarks': 35
        };

        // Get elements by their id
        this.totalBooksInput = document.getElementById('totalBooks');
        this.packagingSelect = document.getElementById('packagingType');
        this.orderDetails = document.getElementById('orderDetails');
        this.totalAmount = document.getElementById('totalAmount');
        this.discountInfo = document.getElementById('discountInfo');
        this.calculateBtn = document.getElementById('calculateBtn');
        this.resetBtn = document.getElementById('resetBtn');

        this.calculateBtn.onclick = () => this.calculateTotal();
        this.resetBtn.onclick = () => this.resetForm();
    }

    //returns the price of an item 
    getValue(item) {
        if (this.packagingPrices[item]) {
            return this.packagingPrices[item];
        }
        if (this.servicePrices[item]) {
            return this.servicePrices[item];
        }
        return 0;
    }

    //calculates the total cost of packaging and services
    calculateTotal() {
        let booksCount = parseInt(this.totalBooksInput.value);
        if (isNaN(booksCount) || booksCount < 1 || booksCount > 20) {
            alert('Введіть кількість книг від 1 до 20');
            return;
        }

        let packagingType = this.packagingSelect.value;
        let packagingPrice = this.getValue(packagingType);
        let servicesTotal = 0;
        let selectedServices = [];

        document.querySelectorAll('.calculator__checkboxes input:checked').forEach(checkbox => {
            let service = checkbox.value;
            servicesTotal += this.getValue(service);
            selectedServices.push(service);
        });

        let packagingTotal = packagingPrice * booksCount;
        let subtotal = packagingTotal + servicesTotal;

        // Determine discount based on number of books
        let discount = 0;
        if (booksCount >= 7) {
            discount = 15;
        } else if (booksCount >= 4) {
            discount = 10;
        }

        // Calculate discount amount and final total price
        let discountAmount = (subtotal * discount) / 100;
        let finalTotal = subtotal - discountAmount;

        // Update the display with the calculated results
        this.updateDisplay(booksCount, packagingType, packagingPrice, servicesTotal,
            packagingTotal, discount, discountAmount, finalTotal);
    }

    //updates the HTML with order details and total
    updateDisplay(booksCount, packagingType, packagingPrice, servicesTotal,
        packagingTotal, discount, discountAmount, finalTotal) {


        let packagingNames = {
            'gift': 'Подарункова папір',
            'premium': 'Преміум-коробка',
            'eco': 'Еко-пакування',
            'luxury': 'Люкс'
        };

        let details = '';

        details += `<div class="order-item">
                   <span class="item-name">Кількість книг:</span>
                   <span class="item-value">${booksCount} шт.</span>
                </div>`;

        details += `<div class="order-item">
                   <span class="item-name">Тип упаковки:</span>
                   <span class="item-value">${packagingNames[packagingType]}</span>
                </div>`;

        details += `<div class="order-item">
                   <span class="item-name">Вартість упаковки:</span>
                   <span class="item-value">${packagingPrice} грн × ${booksCount} = ${packagingTotal} грн</span>
                </div>`;

        if (servicesTotal > 0) {
            details += `<div class="order-item">
                       <span class="item-name">Додаткові послуги:</span>
                       <span class="item-value">${servicesTotal} грн</span>
                    </div>`;
        }

        this.orderDetails.innerHTML = details;

        // Display discount information if discount is applied 
        if (discount > 0) {
            this.discountInfo.style.display = 'block';
            this.discountInfo.innerHTML = `Знижка за кількість (${discount}%): -${discountAmount.toFixed(2)} грн`;
        } else {
            this.discountInfo.style.display = 'none';
        }

        this.totalAmount.textContent = `${finalTotal.toFixed(2)} грн`;
    }

    resetForm() {
        this.totalBooksInput.value = 1;
        this.packagingSelect.value = 'gift';

        document.querySelectorAll('.calculator__checkboxes input:checked').forEach(checkbox => {
            checkbox.checked = false;
        });

        this.orderDetails.innerHTML = '<p>Деталі замовлення будуть тут</p>';
        this.totalAmount.textContent = '0 грн';
        this.discountInfo.style.display = 'none';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const calculator = new GiftPackagingCalculator();
});