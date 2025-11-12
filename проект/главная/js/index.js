new Vue({
    el: '#app',
    data() {
        return {
            name: '',
            phone: '',
            comment: ''
        }
    },
    methods: {
        sendForm() {
            if (!this.name || !this.phone || !this.comment) {
                alert('Заполните все поля!');
                return;
            }
            

            console.log(`Имя: ${this.name}, Телефон: ${this.phone}, Комментарий: ${this.comment}`);
            alert('Форма успешно отправлена.');
        }
    }
});
