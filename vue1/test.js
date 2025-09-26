const app = Vue.createApp({
  data() {
    return {
      showBook: true,
      title: "Metamorphosis",
      author: "Franz Kafka",
      age: 40,
      x: 0,
      y: 0,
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
    }
  },
});

app.mount("#container");
