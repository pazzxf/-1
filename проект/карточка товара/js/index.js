new Vue({
    el: '.caard',
    data: {
        cart: 0 
    },

    methods: {
        increment() {
            this.cart += 1
        },

        decrement() {
            if (this.cart > 0) {
                this.cart -= 1
            } 
        }
    }
})