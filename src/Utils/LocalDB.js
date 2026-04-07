
const getAllReadListFormLocalDB = () => {
      const allReadList = localStorage.getItem('readList');
      console.log(allReadList, 'ReadList from Local DB');

      if(allReadList) return allReadList;
        return [];
      }




const addReadListToLocalDB = () => {

}

export {getAllReadListFormLocalDB, addReadListToLocalDB};