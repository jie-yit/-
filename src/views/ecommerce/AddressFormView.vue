<template>
  <div class="address-form-view">
    <Header :title="pageTitle" :showBack="true" />

    <div class="form-content">
      <el-form :model="formData" class="address-form" @submit.prevent="handleSubmit">
        <el-form-item label="收货人" prop="name">
          <el-input
            v-model="formData.name"
            placeholder="请输入收货人姓名"
            class="form-input"
          />
        </el-form-item>

        <el-form-item label="手机号码" prop="phone">
          <el-input
            v-model="formData.phone"
            type="tel"
            placeholder="请输入手机号码"
            maxlength="11"
            class="form-input"
          />
        </el-form-item>

        <el-form-item label="所在地区">
          <div class="region-selectors">
            <el-select
              v-model="formData.province"
              placeholder="省份"
              class="region-select"
              @change="handleProvinceChange"
            >
              <el-option v-for="province in provinces" :key="province" :label="province" :value="province" />
            </el-select>
            <el-select
              v-model="formData.city"
              placeholder="城市"
              class="region-select"
              :disabled="!formData.province"
              @change="handleCityChange"
            >
              <el-option v-for="city in cities" :key="city" :label="city" :value="city" />
            </el-select>
            <el-select
              v-model="formData.district"
              placeholder="区县"
              class="region-select"
              :disabled="!formData.city"
            >
              <el-option v-for="district in districts" :key="district" :label="district" :value="district" />
            </el-select>
          </div>
        </el-form-item>

        <el-form-item label="详细地址" prop="detail">
          <el-textarea
            v-model="formData.detail"
            placeholder="街道、楼牌号等详细信息"
            :rows="3"
            class="form-textarea"
          />
        </el-form-item>

        <el-form-item class="set-default">
          <el-switch
            v-model="formData.isDefault"
            active-color="#ff4400"
            inactive-color="#ccc"
          />
          <span class="switch-label">设为默认地址</span>
        </el-form-item>

        <div class="form-actions">
          <el-button type="primary" class="submit-btn" @click="handleSubmit" :loading="isSubmitting">
            {{ isSubmitting ? '保存中...' : '保存地址' }}
          </el-button>
        </div>
      </el-form>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAddressesStore } from '@/stores/addresses'
import { useUserStore } from '@/stores/user'
import Header from '@/components/Header.vue'
import { ElMessage } from 'element-plus'

const route = useRoute()
const router = useRouter()
const addressesStore = useAddressesStore()
const userStore = useUserStore()

const formData = reactive({
  name: '',
  phone: '',
  province: '',
  city: '',
  district: '',
  detail: '',
  isDefault: false
})

const isSubmitting = ref(false)

const DEFAULT_DISTRICTS = ['城区', '郊区', '开发区', '高新区', '其他区域']

const isEditing = computed(() => !!route.params.id && route.params.id !== 'new')
const pageTitle = computed(() => isEditing.value ? '编辑收货地址' : '添加收货地址')

const provinces = [
  '北京市', '天津市', '河北省', '山西省', '内蒙古自治区',
  '辽宁省', '吉林省', '黑龙江省', '上海市', '江苏省',
  '浙江省', '安徽省', '福建省', '江西省', '山东省',
  '河南省', '湖北省', '湖南省', '广东省', '广西壮族自治区',
  '海南省', '重庆市', '四川省', '贵州省', '云南省',
  '西藏自治区', '陕西省', '甘肃省', '青海省', '宁夏回族自治区', '新疆维吾尔自治区'
]

const citiesMap = {
  '广东省': ['广州市', '深圳市', '珠海市', '汕头市', '佛山市', '韶关市', '湛江市', '肇庆市', '江门市', '茂名市', '惠州市', '梅州市', '汕尾市', '河源市', '阳江市', '清远市', '东莞市', '中山市', '潮州市', '揭阳市', '云浮市'],
  '浙江省': ['杭州市', '宁波市', '温州市', '嘉兴市', '湖州市', '绍兴市', '金华市', '衢州市', '舟山市', '台州市', '丽水市'],
  '江苏省': ['南京市', '无锡市', '徐州市', '常州市', '苏州市', '南通市', '连云港市', '淮安市', '盐城市', '扬州市', '镇江市', '泰州市', '宿迁市'],
  '北京市': ['东城区', '西城区', '朝阳区', '丰台区', '石景山区', '海淀区', '门头沟区', '房山区', '通州区', '顺义区', '昌平区', '大兴区', '怀柔区', '平谷区', '密云区', '延庆区'],
  '上海市': ['黄浦区', '徐汇区', '长宁区', '静安区', '普陀区', '虹口区', '杨浦区', '闵行区', '宝山区', '嘉定区', '浦东新区', '金山区', '松江区', '青浦区', '奉贤区', '崇明区'],
  '四川省': ['成都市', '自贡市', '攀枝花市', '泸州市', '德阳市', '绵阳市', '广元市', '遂宁市', '内江市', '乐山市'],
  '湖南省': ['长沙市', '株洲市', '湘潭市', '衡阳市', '邵阳市', '岳阳市', '常德市', '张家界市', '益阳市', '郴州市'],
  '湖北省': ['武汉市', '黄石市', '十堰市', '宜昌市', '襄阳市', '鄂州市', '荆门市', '孝感市', '荆州市', '黄冈市'],
  '山东省': ['济南市', '青岛市', '淄博市', '枣庄市', '东营市', '烟台市', '潍坊市', '济宁市', '泰安市', '威海市'],
  '河南省': ['郑州市', '开封市', '洛阳市', '平顶山市', '安阳市', '鹤壁市', '新乡市', '焦作市', '濮阳市', '许昌市'],
  '河北省': ['石家庄市', '唐山市', '秦皇岛市', '邯郸市', '邢台市', '保定市', '张家口市', '承德市', '沧州市', '廊坊市'],
  '福建省': ['福州市', '厦门市', '莆田市', '三明市', '泉州市', '漳州市', '南平市', '龙岩市', '宁德市'],
  '安徽省': ['合肥市', '芜湖市', '蚌埠市', '淮南市', '马鞍山市', '淮北市', '铜陵市', '安庆市', '黄山市', '滁州市'],
  '江西省': ['南昌市', '景德镇市', '萍乡市', '九江市', '新余市', '鹰潭市', '赣州市', '吉安市', '宜春市', '抚州市'],
  '广西壮族自治区': ['南宁市', '柳州市', '桂林市', '梧州市', '北海市', '防城港市', '钦州市', '贵港市', '玉林市', '百色市'],
  '海南省': ['海口市', '三亚市', '三沙市', '儋州市'],
  '贵州省': ['贵阳市', '六盘水市', '遵义市', '安顺市', '毕节市', '铜仁市'],
  '云南省': ['昆明市', '曲靖市', '玉溪市', '保山市', '昭通市', '丽江市', '普洱市', '临沧市'],
  '陕西省': ['西安市', '铜川市', '宝鸡市', '咸阳市', '渭南市', '延安市', '汉中市', '榆林市', '安康市', '商洛市'],
  '甘肃省': ['兰州市', '嘉峪关市', '金昌市', '白银市', '天水市', '武威市', '张掖市', '平凉市', '酒泉市', '庆阳市'],
  '青海省': ['西宁市', '海东市'],
  '宁夏回族自治区': ['银川市', '石嘴山市', '吴忠市', '固原市', '中卫市'],
  '新疆维吾尔自治区': ['乌鲁木齐市', '克拉玛依市', '吐鲁番市', '哈密市'],
  '西藏自治区': ['拉萨市', '日喀则市', '昌都市', '林芝市', '山南市', '那曲市'],
  '内蒙古自治区': ['呼和浩特市', '包头市', '乌海市', '赤峰市', '通辽市', '鄂尔多斯市', '呼伦贝尔市', '巴彦淖尔市', '乌兰察布市'],
  '辽宁省': ['沈阳市', '大连市', '鞍山市', '抚顺市', '本溪市', '丹东市', '锦州市', '营口市', '阜新市', '辽阳市'],
  '吉林省': ['长春市', '吉林市', '四平市', '辽源市', '通化市', '白山市', '松原市', '白城市', '延边朝鲜族自治州'],
  '黑龙江省': ['哈尔滨市', '齐齐哈尔市', '鸡西市', '鹤岗市', '双鸭山市', '大庆市', '伊春市', '佳木斯市', '七台河市', '牡丹江市'],
  '山西省': ['太原市', '大同市', '阳泉市', '长治市', '晋城市', '朔州市', '晋中市', '运城市', '忻州市', '临汾市', '吕梁市'],
  '重庆市': ['万州区', '涪陵区', '渝中区', '大渡口区', '江北区', '沙坪坝区', '九龙坡区', '南岸区', '北碚区', '綦江区', '渝北区', '巴南区', '黔江区', '长寿区', '江津区', '合川区', '永川区', '南川区', '璧山区', '铜梁区', '潼南区', '荣昌区', '开州区', '梁平区', '武隆区'],
  '天津市': ['和平区', '河东区', '河西区', '南开区', '河北区', '红桥区', '东丽区', '西青区', '津南区', '北辰区', '武清区', '宝坻区', '滨海新区', '宁河区', '静海区', '蓟州区']
}

const districtsMap = {
  '深圳市': ['罗湖区', '福田区', '南山区', '宝安区', '龙岗区', '盐田区', '龙华区', '坪山区', '光明区'],
  '广州市': ['越秀区', '荔湾区', '海珠区', '天河区', '白云区', '黄埔区', '番禺区', '花都区', '南沙区', '从化区', '增城区'],
  '杭州市': ['上城区', '下城区', '江干区', '拱墅区', '西湖区', '滨江区', '萧山区', '余杭区', '富阳区', '临安区', '桐庐县', '淳安县', '建德市'],
  '南京市': ['玄武区', '秦淮区', '建邺区', '鼓楼区', '浦口区', '栖霞区', '雨花台区', '江宁区', '六合区', '溧水区', '高淳区'],
  '成都市': ['锦江区', '青羊区', '金牛区', '武侯区', '成华区', '龙泉驿区', '青白江区', '新都区', '温江区', '双流区', '郫都区', '新津区'],
  '长沙市': ['芙蓉区', '天心区', '岳麓区', '开福区', '雨花区', '望城区', '长沙县', '浏阳市', '宁乡市'],
  '武汉市': ['江岸区', '江汉区', '硚口区', '汉阳区', '武昌区', '青山区', '洪山区', '东西湖区', '汉南区', '蔡甸区', '江夏区', '黄陂区', '新洲区'],
  '西安市': ['新城区', '碑林区', '莲湖区', '灞桥区', '未央区', '雁塔区', '长安区', '高陵区', '鄠邑区', '临潼区'],
  '苏州市': ['姑苏区', '虎丘区', '吴中区', '相城区', '吴江区', '苏州工业园区', '苏州高新区', '常熟市', '张家港市', '昆山市', '太仓市'],
  '无锡市': ['锡山区', '惠山区', '滨湖区', '梁溪区', '新吴区', '江阴市', '宜兴市'],
  '宁波市': ['海曙区', '江北区', '北仑区', '镇海区', '鄞州区', '奉化区', '余姚市', '慈溪市', '象山县', '宁海县'],
  '温州市': ['鹿城区', '龙湾区', '瓯海区', '洞头区', '瑞安市', '乐清市', '永嘉县', '平阳县', '苍南县', '文成县', '泰顺县'],
  '合肥市': ['瑶海区', '庐阳区', '蜀山区', '包河区', '长丰县', '肥东县', '肥西县', '庐江县', '巢湖市'],
  '福州市': ['鼓楼区', '台江区', '仓山区', '马尾区', '晋安区', '长乐区', '闽侯县', '连江县', '罗源县', '闽清县', '永泰县', '平潭县', '福清市'],
  '厦门市': ['思明区', '海沧区', '湖里区', '集美区', '同安区', '翔安区'],
  '南昌市': ['东湖区', '西湖区', '青云谱区', '湾里区', '青山湖区', '新建区', '南昌县', '安义县', '进贤县'],
  '济南市': ['历下区', '市中区', '槐荫区', '天桥区', '历城区', '长清区', '章丘区', '济阳区', '莱芜区', '钢城区'],
  '青岛市': ['市南区', '市北区', '黄岛区', '崂山区', '李沧区', '城阳区', '即墨区', '胶州市', '平度市', '莱西市'],
  '郑州市': ['中原区', '二七区', '管城回族区', '金水区', '上街区', '惠济区', '中牟县', '巩义市', '荥阳市', '新密市', '新郑市', '登封市'],
  '石家庄市': ['长安区', '桥西区', '新华区', '井陉矿区', '裕华区', '藁城区', '鹿泉区', '栾城区', '井陉县', '正定县', '行唐县', '灵寿县', '高邑县', '深泽县', '赞皇县', '无极县', '平山县', '元氏县', '赵县', '辛集市', '晋州市', '新乐市'],
  '重庆市': ['万州区', '涪陵区', '渝中区', '大渡口区', '江北区', '沙坪坝区', '九龙坡区', '南岸区', '北碚区', '綦江区', '渝北区', '巴南区', '黔江区', '长寿区', '江津区', '合川区', '永川区', '南川区', '璧山区', '铜梁区', '潼南区', '荣昌区', '开州区', '梁平区', '武隆区'],
  '天津市': ['和平区', '河东区', '河西区', '南开区', '河北区', '红桥区', '东丽区', '西青区', '津南区', '北辰区', '武清区', '宝坻区', '滨海新区', '宁河区', '静海区', '蓟州区']
}

const cities = computed(() => citiesMap[formData.province] || [])
const districts = computed(() => {
  const cityDistricts = districtsMap[formData.city]
  if (cityDistricts?.length > 0) {
    return cityDistricts
  }
  return DEFAULT_DISTRICTS
})

onMounted(() => {
  addressesStore.loadAddresses()
  if (isEditing.value) {
    loadAddressForEdit()
  }
})

const loadAddressForEdit = () => {
  const addressId = route.params.id
  const address = addressesStore.getAddressById(addressId)
  if (address) {
    Object.assign(formData, address)
  } else {
    ElMessage.error('地址不存在')
    setTimeout(() => router.back(), 1000)
  }
}

const handleProvinceChange = () => {
  formData.city = ''
  formData.district = ''
}

const handleCityChange = () => {
  formData.district = ''
}

const validateForm = () => {
  if (!formData.name.trim()) {
    ElMessage.error('请输入收货人姓名')
    return false
  }
  
  if (!formData.phone) {
    ElMessage.error('请输入手机号码')
    return false
  }
  
  if (!/^1[3-9]\d{9}$/.test(formData.phone)) {
    ElMessage.error('请输入有效的手机号码')
    return false
  }
  
  if (!formData.province) {
    ElMessage.error('请选择省份')
    return false
  }
  
  if (!formData.city) {
    ElMessage.error('请选择城市')
    return false
  }
  
  if (!formData.district) {
    ElMessage.error('请选择区县')
    return false
  }
  
  if (!formData.detail.trim()) {
    ElMessage.error('请输入详细地址')
    return false
  }
  
  return true
}

const handleSubmit = async () => {
  if (!validateForm()) return
  
  isSubmitting.value = true
  
  try {
    const addressData = {
      ...formData,
      userId: userStore.userId
    }
    
    if (isEditing.value) {
      addressesStore.updateAddress(route.params.id, addressData)
      ElMessage.success('地址修改成功')
    } else {
      addressesStore.addAddress(addressData)
      ElMessage.success('地址添加成功')
    }
    
    setTimeout(() => {
      router.back()
    }, 1000)
    
  } catch (error) {
    ElMessage.error('保存失败，请重试')
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style lang="scss">
.address-form-view {
  min-height: 100vh;
  background: #f5f5f5;
  padding-bottom: 30px;

  .form-content {
    padding: 12px;
    margin-top: 8px;
  }

  .address-form {
    background: white;
    border-radius: 12px;
    padding: 0 16px;
    overflow: hidden;
  }

  :deep(.el-form-item) {
    margin-bottom: 0;
    padding: 16px 0;
    border-bottom: 1px solid #f0f0f0;

    &:last-child {
      border-bottom: none;
    }

    .el-form-item__label {
      width: 85px;
      font-size: 15px;
      color: #333;
      font-weight: 500;
      padding-right: 0;
    }

    .el-form-item__content {
      flex: 1;
    }
  }

  .form-input,
  .form-textarea {
    font-size: 15px;
    color: #333;
    background: transparent;
  }

  .form-textarea {
    resize: none;
  }

  .region-selectors {
    display: flex;
    gap: 8px;

    .region-select {
      flex: 1;
      font-size: 14px;

      :deep(.el-select__input) {
        height: 40px;
        line-height: 40px;
      }
    }
  }

  .set-default {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 0;

    .switch-label {
      font-size: 15px;
      color: #333;
    }
  }

  .form-actions {
    padding: 24px 0;
    text-align: center;
  }

  .submit-btn {
    width: 100%;
    height: 48px;
    background: linear-gradient(135deg, #ff4400 0%, #ff6b35 100%);
    border: none;
    border-radius: 24px;
    font-size: 16px;
    font-weight: 600;

    :deep(.el-button__loading-text) {
      color: white;
    }
  }
}
</style>