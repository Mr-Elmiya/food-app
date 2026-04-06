const form = document.getElementById("foodForm");

form.addEventListener("submit" , function(event){
    event.preventDefault();//ページのリロードを止める

    const name = document.getElementById("foodName").value;
    const date = document.getElementById("expiryDate").value;
    //console.log(name, date);//デバッグ用

    //①既存データを取得（なければ空配列）
    let foods = JSON.parse(localStorage.getItem("foods"))||[];

    //②新しいデータを追加
    foods.push({id: Date.now(), name: name, date: date, memo: ""});

    //③保存
    localStorage.setItem("foods", JSON.stringify(foods));
    console.log(foods);

    displayFoods();
    form.reset();
})

function displayFoods() {
  const foods = JSON.parse(localStorage.getItem("foods")) || [];
  
  //並び替え
  const sortType = document.getElementById("sortType").value;
  if (sortType === "id") {
    foods.sort((a, b) => b.id - a.id);
  } else if (sortType === "date") {
    foods.sort((a, b) => new Date(a.date) - new Date(b.date));
  }

  

  const list = document.getElementById("foodList");

  list.innerHTML = "";

  foods.forEach(function(food, index) {
    //期限について
    const li = document.createElement("li");
    li.style.flexDirection = "column";
    li.style.alignItems = "flex-start";
    li.style.justifyContent = "space-between";
    li.style.marginBottom = "10px";

    const today = new Date();
    today.setHours(0,0,0,0);
    const limit = new Date(food.date);
    limit.setHours(0,0,0,0);

    const diff = Math.ceil((limit- today)/(1000*60*60*24));
    let text = "";

    if (diff > 1) {
          text = "あと" + diff + "日";
          li.style.color = "green";
        } else if (diff === 1) {
            text = "明日";
            li.style.color = "orange";
        } else if (diff === 0) {
            text = "今日";
            li.style.color = "red";
        } else {
            text = "期限切れ（" + Math.abs(diff) + "日）";
            li.style.color = "purple"
        }
    const span = document.createElement("span");
    span.textContent = food.name + "（" + food.date + "）" + text;

    //メモ入力
    const memoInput = document.createElement("input");
    memoInput.value = food.memo || "";
    memoInput.placeholder = "メモ";
    
    memoInput.addEventListener("input" , function(){
        let latestfoods = JSON.parse(localStorage.getItem("foods"))||[];
        const target = latestfoods.find(f =>
            f.id === food.id
        );
        if (target) {
            target.memo = memoInput.value;
        }

        //latestfoods[index].memo = memoInput.value;
        localStorage.setItem("foods", JSON.stringify(latestfoods));
    });


    //削除ボタン

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "削除";

    deleteBtn.addEventListener("click" , function(){
            /*foods.splice(index, 1);*/ //削除
            const newFoods = foods.filter(f => f.id !== food.id)
            localStorage.setItem("foods" , JSON.stringify(newFoods));
            displayFoods();//再表示
    });
    deleteBtn.style.marginLeft = "10px";

    //メモから右をそろえる
    const rightBox = document.createElement("div");
    //右側にまとめる
    rightBox.appendChild(memoInput);
    rightBox.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(rightBox);
    list.appendChild(li);
  });
}
const sortType = document.getElementById("sortType");
sortType.addEventListener("change", function() {
    displayFoods();
});

displayFoods();

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js")
    .then(() => console.log("SW registered"));
}

self.skipWaiting();
