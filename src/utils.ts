 

 export function random(len : number){
      let options = "sjfdaisuryendkviwei81263105483";
      let ans = ""
      let length = options.length;
      for(let i = 0 ; i< len ; i++){
          ans += options[Math.floor(Math.random()*length)];
      }
      return ans;
 }