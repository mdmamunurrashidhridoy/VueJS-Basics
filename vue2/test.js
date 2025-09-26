const app = Vue.createApp({
  data() {
    return {
      showBook: true,
      books: [
        {title: 'Metamorphosis', author: 'Franz Kafka', img: 'assets\\img1.jpg', isFav: true},
        {title: 'The Trial', author: 'Franz Kafka', img: 'assets\\img2.webp', isFav:false},
        {title: 'Deyal', author: 'Humayen Ahmed', img: 'assets\\img3.jpeg',isFav:true},
        {title: 'Pother Pachali', author: 'Bibhutibhuson Bondhopodday', img: 'assets\\img4.jpg',isFav:false},
      ]
    };
  },
  methods: {
    toggleShowBook() {
      this.showBook = !this.showBook;
    },
    handleEvent(e) {
      console.log(e);
    },
    handleMouseMove(e) {
        this.x = e.offsetX;
        this.y = e.offsetY;
    },
    toggleFav(book) {
      book.isFav = !book.isFav;
      
    }
  },
});

app.mount("#container");
