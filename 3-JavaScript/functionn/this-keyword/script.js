const student = {
   name:"sagar",
   age:23,
   math:96,
   eng:94,
   phy:98,
   getAvg(){
    let avg =(this.eng+this.math+this.phy)/3;
    console.log(`${this.name}'s avg marks ${avg}`);
    
   }
};
console.log(student.getAvg());

console.log(this );
