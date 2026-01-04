var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import AIOApis from "aio-apis";
import './index.css';
export default class APIS extends AIOApis {
    constructor(p) {
        super({
            token: p.token,
            logout: p.logout,
            base_url: p.base_url,
            id: 'serverstorage',
            lang: 'fa',
            handleErrorMessage: (response) => {
                var _a;
                if (response.status === 401 || ((_a = response.data) === null || _a === void 0 ? void 0 : _a.status) === 401) {
                    p.logout();
                }
                return response.response.data.message;
            }
        });
        this.storage_saveData = (data) => __awaiter(this, void 0, void 0, function* () {
            const { success } = yield this.request({
                name: "storage_saveData",
                url: `/storage/saveData`,
                method: "post",
                description: "ثبت اطلاعات",
                body: { data: JSON.stringify(data) }
            });
            return success;
        });
        this.storage_loadData = (def) => __awaiter(this, void 0, void 0, function* () {
            const { response, success } = yield this.request({
                name: "storage_loadData",
                url: `/storage/loadData`,
                method: "post",
                description: "دریافت اطلاعات",
                body: { def: JSON.stringify(def) }
            });
            if (success) {
                return JSON.parse(response.data.value.data);
            }
            else {
                return false;
            }
        });
    }
}
export const useApis = (p) => {
    const apis = new APIS(p);
    return {
        save: apis.storage_saveData,
        load: apis.storage_loadData
    };
};
