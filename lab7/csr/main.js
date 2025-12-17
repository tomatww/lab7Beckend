const contentTabs=document.querySelectorAll('.tab-content');

const typesUrl=`../api/types.php`;
const typesTableBody=document.querySelector('#typeTable tbody');
const typesForm=document.getElementById('typeForm');

const purposeUrl=`../api/purpose.php`;
const purposeTableBody=document.querySelector('#purposeTable tbody');
const purposeForm=document.getElementById('purposeForm');

const propertiesUrl=`../api/properties.php`;
const propertiesTableBody=document.querySelector('#propertyTable tbody');
const propertiesForm=document.getElementById('propertyForm');

const oilsUrl=`../api/oils.php`;
const oilsTableBody=document.querySelector('#oilTable tbody');
const oilsForm=document.getElementById('oilForm');

const loginForm=document.getElementById('loginForm');

const typeDropdown=document.querySelector('#oilForm select[name="oilTypeid"]')
const purposeDropdown=document.querySelector('#oilForm select[name="purposeid"]')

const profileUrl=`../api/profile.php`;
function getLoginInfo(){
    fetch(profileUrl)
    .then(response => {
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
    })
    .then(data => {
        if(!data.login){
            document.getElementById('loginContainer').style.display='block';
            document.getElementById('contentContainer').style.display='none';
        } else{
            document.getElementById('loginContainer').style.display='none';
            document.getElementById('contentContainer').style.display='block';
            displayTypes();
            displayPurpose();
            displayProperties();
            displayOils();
        }
    })
    .catch(error => {
        console.error('There was a problem with the fetch operation:', error);
    });
}
function showContentTab(target){
    for(let i=0;i<contentTabs.length;i++){
        contentTabs[i].style.display='none';
    }
    document.querySelector(target).style.display='block';
}
showContentTab('#typeContent');
function displayTypes(){
    fetch(typesUrl)
    .then(response => {
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
    })
    .then(data => {
        let types=data.types;
        let content=``;
        let dropDownOptions=``;
        for (let i=0;i<types.length;i++){
            dropDownOptions+=`<option value="${types[i].id}">${types[i].name}</option>`;
            content+=`<tr>
                    <td>${types[i].id}</td>
                    <td>${types[i].name}</td>
                    <td>
                        <a class="btn btn-warning edit-type-btn" data-id="${types[i].id}" href="#">Редагувати</a>
                        <a class="btn btn-danger delete-type-btn" data-id="${types[i].id}" href="#">Видалити</a>
                    </td>
                </tr>`;
        }
        typeDropdown.innerHTML=dropDownOptions;
        typesTableBody.innerHTML=content;
    })
    .catch(error => {
        console.error('There was a problem with the fetch operation:', error);
    });
}
showContentTab('#purposeContent');
function displayPurpose(){
    fetch(purposeUrl)
    .then(response => {
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
    })
    .then(data => {
        let purpose=data.purpose;
        let content=``;
        let dropDownOptions=``;
        for (let i=0;i<purpose.length;i++){
            dropDownOptions+=`<option value="${purpose[i].id}">${purpose[i].name}</option>`;
            content+=`<tr>
                    <td>${purpose[i].id}</td>
                    <td>${purpose[i].name}</td>
                    <td>
                        <a class="btn btn-warning edit-purpose-btn" data-id="${purpose[i].id}" href="#">Редагувати</a>
                        <a class="btn btn-danger delete-purpose-btn" data-id="${purpose[i].id}" href="#">Видалити</a>
                    </td>
                </tr>`;
        }
        purposeDropdown.innerHTML=dropDownOptions;
        purposeTableBody.innerHTML=content;
    })
    .catch(error => {
        console.error('There was a problem with the fetch operation:', error);
    });
}
function displayProperties() {
    fetch(propertiesUrl)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            let properties = data.properties;
            let content = ``;
            let inputsContent = ``;
            for (let i = 0; i < properties.length; i++) {
                // Таблиця
                content += `<tr>
                    <td>${properties[i].id}</td>
                    <td>${properties[i].name}</td>
                    <td>${properties[i].units}</td>
                    <td>
                        <a class="btn btn-warning edit-property-btn" data-id="${properties[i].id}" href="#">Редагувати</a>
                        <a class="btn btn-danger delete-property-btn" data-id="${properties[i].id}" href="#">Видалити</a>
                    </td>
                </tr>`;
                
                // ВАЖЛИВО: Тут назва має бути через ДЕФІС (prop-)
                inputsContent += `<div class="mb-2">
                    <label class="form-label small">${properties[i].name} (${properties[i].units})</label>
                    <input type="text" class="form-control prop-input" name="prop-${properties[i].id}"/>
                </div>`;
            }
            propertiesTableBody.innerHTML = content;
            // Вставляємо поля у форму олій
            document.getElementById('propertiesInputContainer').innerHTML = inputsContent;
        })
        .catch(error => {
            console.error('There was a problem with the fetch operation:', error);
        });
}
function displayOils() {
    fetch(oilsUrl)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            let oils = data.oils;
            let content = ``;
            for (let i = 0; i < oils.length; i++) {
                let propertiesContent = ``;
                if (oils[i].properties) {
                    for (let j = 0; j < oils[i].properties.length; j++) {
                        // --- ОСЬ ТУТ ЗМІНА ---
                        // Перевіряємо, чи є значення (value) і чи воно не пусте
                        let prop = oils[i].properties[j];
                        if (prop.value && prop.value.toString().trim() !== "") {
                            propertiesContent += `
                            ${prop.name}: ${prop.value} ${prop.units} </br>
                            `;
                        }
                    }
                }
                content += `<tr>
                    <td>${oils[i].id}</td>
                    <td>${oils[i].commonName}</td>
                    <td>${oils[i].oilTypename}</td>
                    <td>${oils[i].purposename}</td>
                    <td>${propertiesContent}</td>
                    <td>
                        <a class="btn btn-warning edit-oil-btn" data-id="${oils[i].id}" href="#">Редагувати</a>
                        <a class="btn btn-danger delete-oil-btn" data-id="${oils[i].id}" href="#">Видалити</a>
                    </td>
                </tr>`;
            }
            oilsTableBody.innerHTML = content;
        })
        .catch(error => {
            console.error('There was a problem with the fetch operation:', error);
        });
}
 typesForm.addEventListener("submit", function(event) {
        event.preventDefault(); 
        const dataToSend = {
            name: document.querySelector('#typeForm input[name="name"]').value,
            id:document.querySelector('#typeForm input[name="id"]').value
        };
        let options={}
        if(dataToSend['id']){
            options = {
                method: 'UPDATE',
                headers: {
                'Content-Type': 'application/json'
                },
                body: JSON.stringify(dataToSend)
            };
        } else{
            options = {
                method: 'POST',
                headers: {
                'Content-Type': 'application/json'
                },
                body: JSON.stringify(dataToSend)
            };
        }
        
        fetch(typesUrl, options)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            typesForm.reset();
            document.querySelector('#typeForm input[name="id"]').value='';
            displayTypes();
        });

    });
 purposeForm.addEventListener("submit", function(event) {
        event.preventDefault(); 
        const dataToSend = {
            name: document.querySelector('#purposeForm input[name="name"]').value,
            id:document.querySelector('#purposeForm input[name="id"]').value
        };
        let options={}
        if(dataToSend['id']){
            options = {
                method: 'UPDATE',
                headers: {
                'Content-Type': 'application/json'
                },
                body: JSON.stringify(dataToSend)
            };
        } else{
            options = {
                method: 'POST',
                headers: {
                'Content-Type': 'application/json'
                },
                body: JSON.stringify(dataToSend)
            };
        }
        
        fetch(purposeUrl, options)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            purposeForm.reset();
            document.querySelector('#purposeForm input[name="id"]').value='';
            displayPurpose();
        });

    });
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault(); 
        const dataToSend = {
            login: document.querySelector('#loginForm input[name="login"]').value,
            password:document.querySelector('#loginForm input[name="password"]').value
        };
        let options = {
                method: 'POST',
                headers: {
                'Content-Type': 'application/json'
                },
                body: JSON.stringify(dataToSend)
            };
        fetch(profileUrl, options)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
            })
            .then(data => {
                if(!data.login){
                    document.getElementById('loginContainer').style.display='block';
                    document.getElementById('contentContainer').style.display='none';
                    document.getElementById('loginError').innerHTML='Неправильний логін або пароль';
                } else{
                    document.getElementById('loginContainer').style.display='none';
                    document.getElementById('contentContainer').style.display='block';
                    document.getElementById('loginError').innerHTML='';
                    displayTypes();
                    displayPurpose();
                    displayProperties();
                    displayOils();
                }
            })
            .catch(error => {
                console.error('There was a problem with the fetch operation:', error);
            });
    });
     propertiesForm.addEventListener("submit", function(event) {
        event.preventDefault(); 
        const dataToSend = {
            units: document.querySelector('#propertyForm input[name="units"]').value,
            name: document.querySelector('#propertyForm input[name="name"]').value,
            id:document.querySelector('#propertyForm input[name="id"]').value
        };
        let options={}
        if(dataToSend['id']){
            options = {
                method: 'UPDATE',
                headers: {
                'Content-Type': 'application/json'
                },
                body: JSON.stringify(dataToSend)
            };
        } else{
            options = {
                method: 'POST',
                headers: {
                'Content-Type': 'application/json'
                },
                body: JSON.stringify(dataToSend)
            };
        }
        
        fetch(propertiesUrl, options)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            propertiesForm.reset();
            document.querySelector('#propertyForm input[name="id"]').value='';
            displayProperties();
        });

    });
    oilsForm.addEventListener("submit", function(event) {
        event.preventDefault();
        let propInputs=document.querySelectorAll('.prop-input');
        let inputValuesArray=[];
        for(let i=0;i<propInputs.length;i++){
            inputValuesArray[propInputs[i].getAttribute('name')]=propInputs[i].value;
        }
        const dataToSend = {
            commonName: document.querySelector('#oilForm input[name="commonName"]').value,
            oilTypeid: document.querySelector('#oilForm input[name="oilTypeid"]').value,
            purposeid:document.querySelector('#oilForm input[name="purposeid"]').value,
            id:document.querySelector('#oilForm input[name="id"]').value,
            ...inputValuesArray
        };
        let options={}
        if(dataToSend['id']){
            options = {
                method: 'UPDATE',
                headers: {
                'Content-Type': 'application/json'
                },
                body: JSON.stringify(dataToSend)
            };
        } else{
            options = {
                method: 'POST',
                headers: {
                'Content-Type': 'application/json'
                },
                body: JSON.stringify(dataToSend)
            };
        }
        
        fetch(oilsUrl, options)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            oilsForm.reset();
            document.querySelector('#oilForm input[name="id"]').value='';
            displayOils();
        });

    });
document.addEventListener('click', function(event) {
  if (event.target.classList.contains('delete-type-btn')) {
    event.preventDefault();
    let id=event.target.getAttribute('data-id');
    const options = {
            method: 'DELETE'
        };
    fetch(typesUrl+`?id=`+id, options)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            displayTypes();
        });    
  } else if (event.target.classList.contains('edit-type-btn')) {
    event.preventDefault();
    let id=event.target.getAttribute('data-id');
    fetch(typesUrl+`?id=`+id)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
    })
    .then(data => {
        let type=data;
            document.querySelector('#typeForm input[name="name"]').value=type.name,
            document.querySelector('#typeForm input[name="id"]').value=type.id
        });    
  } else if (event.target.classList.contains('delete-purpose-btn')) {
    event.preventDefault();
    let id=event.target.getAttribute('data-id');
    const options = {
            method: 'DELETE'
        };
    fetch(purposeUrl+`?id=`+id, options)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            displayPurpose();
        });    
  } else if (event.target.classList.contains('edit-purpose-btn')) {
    event.preventDefault();
    let id=event.target.getAttribute('data-id');
    fetch(purposesUrl+`?id=`+id)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
    })
    .then(data => {
        let purpose=data;
            document.querySelector('#purposeForm input[name="name"]').value=purpose.name,
            document.querySelector('#purposeForm input[name="id"]').value=purpose.id
        }); 
  }
    else if (event.target.classList.contains('delete-property-btn')) {
    event.preventDefault();
    let id=event.target.getAttribute('data-id');
    const options = {
            method: 'DELETE'
        };
    fetch(propertiesUrl+`?id=`+id, options)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            displayProperties();
        });    
  } else if (event.target.classList.contains('edit-property-btn')) {
    event.preventDefault();
    let id=event.target.getAttribute('data-id');
    fetch(propertiesUrl+`?id=`+id)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
    })
    .then(data => {
        let property=data;
            document.querySelector('#propertyForm input[name="units"]').value=property.units,
            document.querySelector('#propertyForm input[name="name"]').value=property.name,
            document.querySelector('#propertyForm input[name="id"]').value=property.id
        });    
  } else if (event.target.classList.contains('edit-oil-btn')) {
    event.preventDefault();
    let id = event.target.getAttribute('data-id');
    
    fetch(oilsUrl + `?id=` + id)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            let oil = data;
            
            // Заповнення текстових полів
            document.querySelector('#oilForm input[name="commonName"]').value = oil.commonName;
            document.querySelector('#oilForm input[name="id"]').value = oil.id;

            // Заповнення випадаючих списків (Тепер це спрацює!)
            let typeSelect = document.querySelector('#oilForm select[name="oilTypeid"]');
            if(typeSelect && oil.oilTypeid) typeSelect.value = oil.oilTypeid;

            let purposeSelect = document.querySelector('#oilForm select[name="purposeid"]');
            if(purposeSelect && oil.purposeid) purposeSelect.value = oil.purposeid;

            // Очищення характеристик
            let allPropInputs = document.querySelectorAll('.prop-input');
            for(let k=0; k < allPropInputs.length; k++){
                allPropInputs[k].value = ''; 
            }

            // Заповнення характеристик
            if (oil.properties) {
                for (let i = 0; i < oil.properties.length; i++) {
                    let propId = oil.properties[i].propertyid || oil.properties[i].property_id || oil.properties[i].id;
                    let val = oil.properties[i].value;
                    let propInput = document.querySelector(`#oilForm input[name="prop-${propId}"]`);
                    
                    if (propInput) {
                        propInput.value = val;
                    }
                }
            }
        }); 
  }
   else if (event.target.classList.contains('nav-btn')) {
    event.preventDefault();
    if(event.target.id=='logoutBtn'){
        fetch(profileUrl+'?action=logout')
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            getLoginInfo();
        })
        .catch(error => {
            console.error('There was a problem with the fetch operation:', error);
        });
    } else{
        showContentTab(event.target.getAttribute('data-target'));
    }
  }
});    
getLoginInfo();